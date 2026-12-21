# Rian Bayu Ananda · Portfolio

Personal portfolio of Rian Bayu Ananda, Front-End Developer. Bilingual (Indonesian at `/`, English at `/en`),
light and dark themes, an **Experience mode** with scroll-driven 3D and motion, and a **Recruiter mode** that
shows a fast, print-friendly resume view.

Every page is prerendered to static HTML at build time, so content, SEO tags and structured data are there
before any JavaScript runs. The site is a static build meant for Cloudflare Pages.

## Stack

| Area     | Choice                                                                            |
| -------- | --------------------------------------------------------------------------------- |
| UI       | React 19, TypeScript (strict), Vite 8                                             |
| Styling  | Tailwind CSS 4 (CSS-first tokens in `src/styles/index.css`)                       |
| Routing  | React Router 7, prerendered with `react-dom/static`                               |
| Motion   | GSAP + ScrollTrigger + SplitText, Lenis smooth scroll, Motion for UI transitions  |
| 3D       | three.js through React Three Fiber, desktop only, loaded when the browser is idle |
| i18n     | i18next + react-i18next, language taken from the URL                              |
| State    | Zustand (theme, language, mode; saved in `localStorage` under `rba-prefs`)        |
| UI parts | Radix Dialog (mobile menu), cmdk (command palette, Ctrl/Cmd + K), lucide icons    |
| Tests    | Vitest + Testing Library, Playwright + axe-core                                   |

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Script                            | What it does                                                                                             |
| --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run dev`                     | Development server                                                                                       |
| `npm run build`                   | Type-check, client build, server build, prerender every route into `dist/`                               |
| `npm run preview`                 | Serves `dist/` the way Cloudflare Pages does (`/projects` → `projects.html`, 404 page, security headers) |
| `npm run typecheck`               | TypeScript only                                                                                          |
| `npm run lint`                    | ESLint                                                                                                   |
| `npm run format` / `format:check` | Prettier                                                                                                 |
| `npm test`                        | Unit and component tests                                                                                 |
| `npm run test:e2e`                | Playwright end-to-end and accessibility tests (builds are served with `vite preview`)                    |
| `npm run analyze`                 | Bundle report in `stats.html`                                                                            |
| `npm run github:data`             | Lists public repositories as candidates for the GitHub section (see `docs/CONTENT.md`)                   |
| `npm run build:preview`           | Self-contained preview build in `dist-artifact/` (relative paths, in-memory router)                      |

## Project structure

```
src/
  app/            App shell, routes (lazy pages that can be preloaded)
  sections/       Home page sections (Hero, About, Experience, Expertise, Projects, …)
  pages/          Route pages (projects, case study, resume, recruiter, 404)
  components/     Layout, UI, project visuals, resume, three.js scene
  features/       Theme, language, Experience/Recruiter mode, smooth scroll, command palette
  data/           All portfolio content (typed). Edit here to update the site.
  locales/        UI strings, id and en
  lib/            i18n, SEO tags and JSON-LD, scroll, helpers
scripts/
  prerender.mjs   Writes HTML per route, 404.html, sitemap.xml, robots.txt, _headers
  fetch-github.mjs
tests/unit, tests/e2e
docs/             Architecture, content, deployment and QA notes
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how rendering, motion, modes and i18n fit together
- [docs/CONTENT.md](docs/CONTENT.md): how to update projects, experience, skills, CV and photo
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Cloudflare Pages setup
- [docs/QA-REPORT.md](docs/QA-REPORT.md): test, accessibility, performance and security results

## Content rules

- Nothing on the site is invented. Each project's sources are listed in `src/data/sources.ts`
  (kept out of the browser bundle).
- Repositories whose name contains "Up2Date" (any case) are excluded from everything.
- No skill percentages, no invented statistics, no repository links to company code.
