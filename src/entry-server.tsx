import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App from '@/app/App'
import { preloadRoute } from '@/app/routes'
import { allRoutes, getMeta, headTags } from '@/lib/seo'
import i18n from '@/lib/i18n'
import { langFromPath } from '@/lib/content'

export async function render(url: string) {
  await i18n.changeLanguage(langFromPath(url))
  // With the page module already loaded nothing suspends, so the HTML holds the page itself and no
  // inline reveal scripts (which the Content-Security-Policy would block).
  await preloadRoute(url)
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>,
    // Keep every Suspense boundary inline. Large ones would otherwise be moved to the end of the page
    // and revealed by an inline script, which the Content-Security-Policy blocks.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  const html = await new Response(prelude).text()
  const meta = getMeta(url)
  return { html, head: headTags(meta), lang: meta.lang }
}

export { allRoutes }
