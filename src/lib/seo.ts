import { projectBySlug, projects } from '@/data/projects'
import { profile } from '@/data/profile'
import { L, langFromPath, stripLang, withLang } from './content'
import i18n from './i18n'
import type { Lang } from '@/data/types'

export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://ribayu-portfolio.pages.dev'

export interface PageMeta {
  title: string
  description: string
  path: string
  lang: Lang
  alternates: Record<Lang, string>
  noindex?: boolean
  jsonLd?: object[]
}

const t = (key: string, lang: Lang) => i18n.getFixedT(lang)(key)

/** All prerendered routes (both languages). */
export function allRoutes(): string[] {
  const base = ['/', '/projects', '/resume', '/recruiter', ...projects.map((p) => `/projects/${p.slug}`)]
  return base.flatMap((p) => [withLang(p, 'id'), withLang(p, 'en')])
}

export function getMeta(pathname: string): PageMeta {
  const lang = langFromPath(pathname)
  const path = stripLang(pathname)
  const alternates = { id: withLang(path, 'id'), en: withLang(path, 'en') }
  const base = { path, lang, alternates }
  if (path === '/')
    return {
      ...base,
      title: t('meta.homeTitle', lang),
      description: t('meta.homeDescription', lang),
      jsonLd: [
        personLd(lang),
        {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: { '@id': `${SITE_URL}/#person` },
          inLanguage: lang,
        },
      ],
    }
  if (path === '/projects')
    return { ...base, title: t('meta.projectsTitle', lang), description: t('meta.projectsDescription', lang) }
  if (path === '/resume')
    return {
      ...base,
      title: t('meta.resumeTitle', lang),
      description: t('meta.resumeDescription', lang),
      jsonLd: [personLd(lang)],
    }
  if (path === '/recruiter')
    return { ...base, title: t('meta.recruiterTitle', lang), description: t('meta.resumeDescription', lang) }
  const m = path.match(/^\/projects\/([^/]+)$/)
  const p = m ? projectBySlug(m[1]!) : undefined
  if (p)
    return {
      ...base,
      title: `${L(p.name, lang)} | ${profile.name}`,
      description: L(p.summary, lang),
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: L(p.name, lang),
          description: L(p.summary, lang),
          creator: { '@id': `${SITE_URL}/#person` },
          keywords: p.stack.join(', '),
          inLanguage: lang,
          url: `${SITE_URL}${withLang(path, lang)}`,
        },
      ],
    }
  return {
    ...base,
    title: t('meta.notFoundTitle', lang),
    description: t('meta.homeDescription', lang),
    noindex: true,
  }
}

function personLd(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    jobTitle: L(profile.role, lang),
    description: L(profile.summary, lang),
    email: `mailto:${profile.email}`,
    url: SITE_URL,
    sameAs: [profile.github, profile.linkedin],
    worksFor: { '@type': 'Organization', name: 'PT Seleris Meditekno Internasional' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universitas Gunadarma' },
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
  }
}

/** Head tags as an HTML string, used by the prerender script. */
export function headTags(meta: PageMeta) {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const url = `${SITE_URL}${meta.alternates[meta.lang]}`
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<link rel="alternate" hreflang="id" href="${SITE_URL}${meta.alternates.id}">`,
    `<link rel="alternate" hreflang="en" href="${SITE_URL}${meta.alternates.en}">`,
    `<link rel="alternate" hreflang="x-default" href="${SITE_URL}${meta.alternates.id}">`,
    `<meta property="og:type" content="${meta.path.startsWith('/projects/') ? 'article' : 'profile'}">`,
    `<meta property="og:title" content="${esc(meta.title)}">`,
    `<meta property="og:description" content="${esc(meta.description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${SITE_URL}/og.png">`,
    `<meta property="og:locale" content="${meta.lang === 'id' ? 'id_ID' : 'en_US'}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    meta.noindex ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow">',
    ...(meta.jsonLd ?? []).map(
      (j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`,
    ),
  ]
  return tags.join('\n    ')
}
