# Architecture

## Rendering

1. `npm run build` makes the client bundle (`vite build`) and a server bundle of `src/entry-server.tsx`.
2. `scripts/prerender.mjs` renders every route with `react-dom/static` `prerender()` inside a `StaticRouter`
   and writes it into the `index.html` template:
   - `/` → `dist/index.html`, every other route → `dist/<route>.html` (for example `dist/en/projects.html`).
     Cloudflare Pages serves `/en/projects` from that file with no redirect, which matches the canonical URLs.
   - `404.html` for unknown paths, marked with `data-not-found` on `#root`.
   - `sitemap.xml` with `hreflang` alternates, `robots.txt`, and `_headers` (security headers and caching).
3. Before each render the server sets the language from the URL and loads the page module, and Suspense
   boundaries are kept inline (`progressiveChunkSize: Infinity`). The result is HTML that holds the whole
   page and no inline scripts except the theme script. The build fails if any other inline script appears,
   because the Content-Security-Policy would block it and leave content hidden.
4. In the browser, `src/main.tsx` sets the language and loads the current page module, then hydrates inside
   `startTransition` so hydration is split into short tasks. The 404 page and Recruiter mode render fresh
   instead, because what they show differs from the HTML on the page.

## Routes

Indonesian routes have no prefix, English routes start with `/en`:
`/`, `/projects`, `/projects/:slug`, `/resume`, `/recruiter`, and a not-found page for anything else.
`/recruiter` is `noindex` and disallowed in `robots.txt`; it is a view of the resume for recruiters.

Pages other than home are lazy (`src/app/routes.tsx`). `lazyPage()` wraps `React.lazy` and adds `preload()`;
once a module is loaded the page renders without suspending.

## Preferences and modes

`src/features/preferences/store.ts` keeps theme, mode and the last language in `localStorage` (`rba-prefs`).
An inline script in `index.html` applies the theme before first paint, so there is no flash.

- **Experience mode** (default): smooth scroll (Lenis), GSAP ScrollTrigger animations, the pinned horizontal
  project strip on desktop, and the hero visual.
- **Recruiter mode**: the home page becomes the resume view with no heavy motion and no 3D.
- `prefers-reduced-motion` always wins: no smooth scroll, no pinning, no 3D, no animated text.

## Hero visual

- Desktop (≥1024px, motion allowed): a three.js scene (`components/three/HeroScene.tsx`) that turns a process
  flow into an interface as you scroll. It loads with `requestIdleCallback`, renders on demand only, and stops
  when the hero is off screen.
- Phones and reduced motion: a 2D SVG version of the same idea (`FlowFallback.tsx`) with CSS transforms only.
- Shared geometry lives in `components/three/layout.ts`, so both versions show the same diagram.

## Internationalisation

UI strings are in `src/locales/{id,en}/common.json`; content in `src/data` uses `{ id, en }` objects.
A unit test checks that both locale files have the same keys.

## SEO

`src/lib/seo.ts` builds titles, descriptions, canonical and `hreflang` links, Open Graph tags and JSON-LD
(`Person`, `ProfilePage`, `CreativeWork` per case study). Set `SITE_URL` at build time for the real domain.

## Security

- Static site with no backend, no forms, no cookies, no third-party scripts.
- `_headers` sets a strict Content-Security-Policy (scripts only from the site and the theme script by hash),
  `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and HSTS.
- `vite preview` sends the same headers, so the end-to-end tests run under the real policy.
- `GITHUB_TOKEN` is only read by `scripts/fetch-github.mjs` at build time and never reaches the bundle.
- Maintainer notes about where content came from (`src/data/sources.ts`) are not imported by the app; a unit
  test enforces that.
