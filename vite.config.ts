/// <reference types="vitest/config" />
import { defineConfig, type Plugin } from 'vite'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { visualizer } from 'rollup-plugin-visualizer'
import { fileURLToPath, URL } from 'node:url'

/**
 * `vite preview` falls back to index.html for every unknown path. Cloudflare Pages instead serves
 * /projects from projects.html and unknown paths from 404.html, so this makes the preview do the same.
 */
function cloudflareLikePreview(): Plugin {
  return {
    name: 'cloudflare-like-preview',
    configurePreviewServer(server) {
      const dist = server.config.build.outDir
      // Send the site-wide headers from _headers too, so tests run under the real Content-Security-Policy.
      const headersFile = join(dist, '_headers')
      const siteHeaders = existsSync(headersFile)
        ? (readFileSync(headersFile, 'utf8').split(/\n\s*\n/)[0] ?? '')
            .split('\n')
            .slice(1)
            .map((line) => line.trim().split(/:\s(.+)/))
            .filter((pair): pair is [string, string] => Boolean(pair[0] && pair[1]))
            .filter(([name]) => name !== 'Strict-Transport-Security')
        : []
      server.middlewares.use((req, res, next) => {
        for (const [name, value] of siteHeaders) res.setHeader(name, value)
        const path = decodeURIComponent((req.url ?? '/').split('?')[0]!).replace(/\/+$/, '')
        if (req.method !== 'GET' || path === '' || /\.[a-z0-9]+$/i.test(path)) return next()
        if (existsSync(join(dist, `${path}.html`)) || existsSync(join(dist, path, 'index.html')))
          return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(join(dist, '404.html')))
      })
    },
  }
}

// mode "artifact": a self-contained preview build (relative asset paths, in-memory router).
// mode "analyze": writes a bundle report to stats.html.
export default defineConfig(({ mode }) => ({
  base: mode === 'artifact' ? './' : '/',
  plugins: [
    react(),
    tailwindcss(),
    cloudflareLikePreview(),
    mode === 'analyze' && visualizer({ filename: 'stats.html', gzipSize: true, brotliSize: true }),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  define: { __ROUTER__: JSON.stringify(mode === 'artifact' ? 'memory' : 'browser') },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
  ssr: { noExternal: ['@fontsource-variable/schibsted-grotesk'] },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./tests/unit/setup.ts'],
    include: ['tests/unit/**/*.test.{ts,tsx}'],
    css: false,
  },
}))
