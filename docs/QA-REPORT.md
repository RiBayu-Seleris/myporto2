# QA report

## Update 2026-12-29: expressive hero and effects

| Check                                                         | Result                                                                                          |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| TypeScript, ESLint, Prettier                                  | Pass                                                                                            |
| Unit tests                                                    | 15 of 15 pass                                                                                   |
| End-to-end tests                                              | 64 pass (now including 16 visual regression screenshots), 2 skipped by design                   |
| Lighthouse mobile, home (2 runs)                              | Performance 100, Accessibility 100, Best Practices 100, SEO 100; LCP 0.8 s, TBT 10–20 ms, CLS 0 |
| Lighthouse mobile, /projects                                  | 100 / 100 / 100 / 100                                                                           |
| Lighthouse desktop, home (2 runs)                             | 100 / 100 / 100 / 100                                                                           |
| Console errors and CSP violations (desktop with WebGL, phone) | None                                                                                            |

Notes:

- Phones still download no three.js; the new effects there are CSS and SVG only.
- The three.js chunk grew from 233 KB to 252 KB gzip (post-processing passes and procedural textures).
  It loads only on desktop, after the page is idle, so Lighthouse does not see the scene start.
- Frame rate of the WebGL scene was not measured on real hardware; the test machine renders WebGL in software.
  The adaptive-quality code lowers resolution and then turns bloom off if frames are slow.
- Visual baselines were made on Linux headless Chromium. On another OS, missing baselines are written on the
  first run.

## Original report (2026-12-20)

Date: 2026-12-20. All results below come from the production build (`npm run build`) served with
`npm run preview`, which mimics Cloudflare Pages (per-route HTML, 404 page, `_headers` including the
Content-Security-Policy). Checks ran in a Linux cloud container with headless Chromium.
Nothing has been deployed, so no field data (real users) exists yet.

## Summary

| Check                                                      | Result                                                                                       |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| TypeScript (`tsc -b`, strict)                              | Pass, 0 errors                                                                               |
| ESLint                                                     | Pass, 0 problems                                                                             |
| Prettier                                                   | All files formatted                                                                          |
| Unit and component tests (Vitest)                          | 15 of 15 pass                                                                                |
| End-to-end tests (Playwright, desktop 1440 px and Pixel 7) | 48 pass, 2 skipped by design (keyboard shortcut is desktop only, mobile menu is mobile only) |
| Accessibility (axe-core, WCAG 2.2 A and AA rules)          | 0 violations on home, projects, a case study and resume, light and dark, desktop and mobile  |
| `npm audit`                                                | 0 known vulnerabilities                                                                      |
| Console errors and CSP violations                          | None on the pages tested                                                                     |
| Horizontal overflow                                        | None at 390 px and 1440 px                                                                   |

## What the end-to-end suite covers

- Each main page loads with no console errors and no horizontal overflow (`/`, `/en`, `/projects`, a case
  study, `/en/resume`, an unknown path).
- Prerendered HTML contains real content, canonical and `hreflang` (works without JavaScript).
- Unknown paths return a real 404 status and the not-found page in the right language.
- Theme persists and is applied before first paint; language switch moves to `/en` and updates `<html lang>`.
- Recruiter mode persists and removes the 3D scene.
- Project filter, case study previous/next navigation, command palette search, mobile menu focus trap and
  focus return.
- Reduced motion: no 3D canvas and no pinned scroll space.

## Lighthouse (lab)

Lighthouse 13.9 defaults: mobile uses a mid-range phone with 4× CPU slowdown and simulated slow 4G.

| Page                              | Device          | Performance | Accessibility | Best Practices | SEO | LCP       | TBT      | CLS |
| --------------------------------- | --------------- | ----------- | ------------- | -------------- | --- | --------- | -------- | --- |
| `/`                               | mobile (3 runs) | 98–100      | 100           | 100            | 100 | 0.8–1.9 s | 10–50 ms | 0   |
| `/projects`                       | mobile          | 100         | 100           | 100            | 100 | 0.8 s     | 0 ms     | 0   |
| `/en/projects/drive-landing-page` | mobile          | 100         | 100           | 100            | 100 | 0.8 s     | 0 ms     | 0   |
| `/resume`                         | mobile          | 100         | 100           | 100            | 100 | 0.8 s     | 0 ms     | 0   |
| `/en/recruiter`                   | mobile          | 100         | 100           | 100            | 66  | 0.8 s     | 10 ms    | 0   |
| `/`                               | desktop         | 100         | 100           | 100            | 100 | 0.2 s     | 0 ms     | 0   |
| `/projects`                       | desktop         | 100         | 100           | 100            | 100 | 0.2 s     | 0 ms     | 0   |

Notes:

- `/recruiter` scores 66 for SEO only because it is deliberately `noindex` (it duplicates the resume page).
- Scores in this container vary between runs; earlier builds measured 86–97 on the mobile home page before
  the fixes listed below. Expect some variation on real devices and networks.
- INP needs real interactions and cannot be measured in the lab. Total Blocking Time is the lab proxy and
  stays under 50 ms.

## Bundle

| File                              | Size   | Gzip   | Loaded                                                                                 |
| --------------------------------- | ------ | ------ | -------------------------------------------------------------------------------------- |
| Main bundle (`index-*.js`)        | 513 KB | 166 KB | Every page                                                                             |
| three.js scene (`HeroScene-*.js`) | 897 KB | 233 KB | Desktop home only, when the browser is idle, in Experience mode without reduced motion |
| GSAP (`gsap-*.js`)                | 117 KB | 45 KB  | When motion is allowed                                                                 |
| Lenis                             | 23 KB  | 6 KB   | When motion is allowed                                                                 |
| Command palette                   | 15 KB  | 5 KB   | On first open                                                                          |
| CSS                               | 34 KB  | 7 KB   | Every page                                                                             |

Phones never download the three.js chunk; they get a 2D SVG version of the hero.

## Issues found and fixed during QA

1. **Prerendered content could stay hidden on Cloudflare.** React moved large Suspense content to the end of
   the HTML and revealed it with an inline script, which the Content-Security-Policy blocks. Fixed by loading
   the page module before rendering and keeping boundaries inline; the build now fails if any unexpected
   inline script appears, and the preview server sends the real CSP so tests catch it.
2. **Hydration mismatch (React error 418) in local testing.** The local preview served the home HTML for every
   path. The build now writes `<route>.html` files (what Cloudflare serves without a redirect) and the preview
   server mimics Cloudflare, including the 404 page.
3. **The shared 404 page** is now rendered fresh instead of hydrated, because one file serves every unknown
   path in both languages.
4. **Main-thread work on phones:** WebGL removed on phones, 3D loads only when idle, palette and menu are
   lazy, hydration runs in a transition.
5. **Accessibility:** label and visible-name mismatch on the logo and language links, ARIA attributes left
   by SplitText, and low contrast during the text reveal were fixed.
6. **Maintainer notes** about repositories and commit counts were moved out of the browser bundle.

## Security review

- Static site: no backend, no forms, no cookies, no analytics, no third-party scripts or fonts.
- Headers: CSP without `unsafe-inline` for scripts, `frame-ancestors 'none'`, `nosniff`, strict referrer,
  restrictive permissions policy, COOP, HSTS.
- No secrets in the repository; `.env` is ignored and `.env.example` holds only names.
- No content from repositories named "Up2Date"; no Seleris 3D or seleris.ai content; no repository links.
- The GitHub section lists repository names and short descriptions only, no statistics.

## Not verified

- Real devices (iOS Safari, Android Chrome on a physical phone) and browsers other than Chromium.
- Screen readers (NVDA, VoiceOver); only automated axe checks and keyboard tests were run.
- `npm run github:data`: the GitHub API refused unauthenticated requests from this container, so the script
  has not been run end to end.
- Field Core Web Vitals, which need a live deployment.
