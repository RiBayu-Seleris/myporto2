// Prerenders every route to static HTML (SEO, fast first paint), then writes sitemap, robots and headers.
import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const SITE_URL = (
  process.env.SITE_URL ||
  process.env.VITE_SITE_URL ||
  'https://ribayu-portfolio.pages.dev'
).replace(/\/$/, '')

const fontFile = (await readdir(join(dist, 'assets'))).find((f) =>
  /schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(f),
)
const fontPreload = fontFile
  ? `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin>`
  : ''
const template = (await readFile(join(dist, 'index.html'), 'utf8')).replace(
  '<!--app-head-->',
  `${fontPreload}\n    <!--app-head-->`,
)
const { render, allRoutes } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href)

const fill = ({ html, head, lang }) =>
  template
    .replace('<html lang="id"', `<html lang="${lang}"`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)

const routes = allRoutes()
for (const url of routes) {
  // Cloudflare Pages serves /projects from projects.html with no redirect, matching the canonical URLs.
  const out = url === '/' ? join(dist, 'index.html') : join(dist, `${url}.html`)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, fill(await render(url)))
}
// 404.html is served for any unknown path, so the client renders it fresh instead of hydrating (see main.tsx).
await writeFile(
  join(dist, '404.html'),
  fill(await render('/404')).replace('<div id="root"', '<div id="root" data-not-found'),
)
console.log(`prerendered ${routes.length} routes + 404`)

const today = new Date().toISOString().slice(0, 10)
const indexable = routes.filter((r) => !r.endsWith('/recruiter'))
const alt = (r) => {
  const base = r.replace(/^\/en(?=\/|$)/, '') || '/'
  const id = base
  const en = base === '/' ? '/en' : `/en${base}`
  return `<xhtml:link rel="alternate" hreflang="id" href="${SITE_URL}${id}"/><xhtml:link rel="alternate" hreflang="en" href="${SITE_URL}${en}"/>`
}
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexable
    .map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod>${alt(r)}</url>`)
    .join('\n')}\n</urlset>\n`,
)
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /recruiter\nDisallow: /en/recruiter\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

// Content-Security-Policy: allow only the inline theme script, by hash.
const inline = template.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? ''
// Any other inline script (for example React's Suspense reveal code) would be blocked by that policy
// and leave content hidden, so the build stops instead.
for (const file of await readdir(dist, { recursive: true })) {
  if (!file.endsWith('.html')) continue
  const page = await readFile(join(dist, file), 'utf8')
  for (const [, attrs, body] of page.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=|application\/ld\+json/.test(attrs) || body === inline) continue
    throw new Error(
      `${file} has an inline script the Content-Security-Policy would block: ${body.slice(0, 60)}`,
    )
  }
}
const hash = createHash('sha256').update(inline).digest('base64')
const csp = [
  "default-src 'self'",
  `script-src 'self' 'sha256-${hash}'`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ')
const headers = `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Cross-Origin-Opener-Policy: same-origin
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`
await writeFile(join(dist, '_headers'), headers)
await rm(join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('wrote sitemap.xml, robots.txt, _headers')
