# Deploying to Cloudflare Pages

The site is fully static. Nothing here has been deployed yet.

## Settings

| Setting                | Value                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| Framework preset       | None                                                                                                     |
| Build command          | `npm run build`                                                                                          |
| Build output directory | `dist`                                                                                                   |
| Node.js version        | 22 or newer (set `NODE_VERSION=22` as an environment variable)                                           |
| Environment variable   | `SITE_URL` = the final address, with no trailing slash, for example `https://ribayu-portfolio.pages.dev` |

`SITE_URL` is used for canonical links, `hreflang`, Open Graph, JSON-LD, `sitemap.xml` and `robots.txt`.
If it is not set the build uses `https://ribayu-portfolio.pages.dev`, which is the address of the
previous portfolio. Choose a new project name or a custom domain and set `SITE_URL` to match before the
first production build.

## What the build adds for Cloudflare

- `dist/<route>.html` per route, so `/projects` is served directly with no redirect.
- `dist/404.html`, which Cloudflare serves with a 404 status for unknown paths. No SPA fallback is used.
- `dist/_headers` with the security headers and caching rules (hashed assets are cached for a year).

## Steps

1. Push the repository to GitHub (only once you have decided to publish it).
2. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git → choose the repository.
3. Enter the settings above and deploy.
4. After the first deploy, open the site and check: a project page, `/en`, an unknown path (should show the
   not-found page), and the response headers of any page (should include `Content-Security-Policy`).
5. Optionally submit `https://<your-domain>/sitemap.xml` in Google Search Console.

## Local check before deploying

```bash
npm run build
npm run preview   # serves dist/ like Cloudflare Pages, including _headers
npm run test:e2e
```
