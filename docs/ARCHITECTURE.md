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
  flow into an interface as you scroll. It loads with `requestIdleCallback` and stops rendering when the hero
  is off screen. What it uses:
  - Physically based materials: frosted glass (transmission and a procedural roughness map), a thin-film
    iridescent panel, and a clearcoat over metallic flakes (procedural normal map) on the accent panel.
  - Image-based lighting from three.js's procedural `RoomEnvironment` (no HDRI download), a pointer-following
    spot light, and a baked contact shadow.
  - GPU particles (`shaders.ts`): positions are computed in the vertex shader, travelling along the connectors
    and then drifting as a cloud once the interface assembles.
  - A procedural atmosphere behind the scene (fbm noise and soft light shafts).
  - Post-processing: MSAA render target, bloom, tone mapping (ACES in dark, Khronos PBR Neutral in light),
    then one pass for chromatic aberration, split-tone colour grade, vignette and film grain.
  - Adaptive quality: when frames get slow, resolution steps down from 1.75× to 1×, then bloom turns off.
  - A cinematic camera that moves from a low three-quarter view of the flow to a front view of the interface.
- Phones and reduced motion: a 2D SVG version (`FlowFallback.tsx`) with data dots that travel along the
  connectors, then the panels assemble with CSS transforms. No three.js is downloaded.
- Shared geometry lives in `components/three/layout.ts`, so both versions show the same diagram.

## Expressive layer (all devices)

- `.aurora`: blurred colour fields behind the hero and contact band, moved with transforms only.
- `.grain`: a static SVG noise texture.
- `.text-sheen`: a gradient that sweeps across the hero name twice, then rests (off with reduced motion).
- `.spotlight` + `useSpotlight`: a light and border glow that follows a mouse pointer on cards, updated at
  most once per frame by a single page-level listener.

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
