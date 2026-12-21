// Lists public repositories as candidates for the curated list in src/data/github.ts.
// It never edits that file: pick what to show by hand, because a repo being public does not mean
// it may be shown in a portfolio.
//
// Usage: npm run github:data            (unauthenticated, 60 requests an hour)
//        GITHUB_TOKEN=... npm run github:data   (higher rate limit; the token stays on this machine)
//
// Rules kept here on purpose:
// - Repositories whose name contains "Up2Date" (any case) are dropped and never written out.
// - Forks, archived repos and private repos are dropped.
// - The token is read from the environment only. Never use a VITE_ prefix for it, or Vite would put it
//   in the browser bundle.
import { writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

const USER = process.env.GITHUB_USER || 'RiBayu-Seleris'
const EXCLUDED = /up2date/i
const out = join(resolve(import.meta.dirname, '..'), 'github-candidates.json')

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-github-data' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

async function get(url) {
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`GitHub answered ${res.status} for ${url}`)
  return res.json()
}

const repos = []
for (let page = 1; page <= 10; page++) {
  const batch = await get(
    `https://api.github.com/users/${USER}/repos?type=owner&sort=updated&per_page=100&page=${page}`,
  )
  repos.push(...batch)
  if (batch.length < 100) break
}

const candidates = repos
  .filter((r) => !EXCLUDED.test(r.name) && !EXCLUDED.test(r.full_name))
  .filter((r) => !r.fork && !r.archived && !r.private)
  .map((r) => ({
    name: r.name,
    description: r.description,
    language: r.language,
    topics: r.topics ?? [],
    homepage: r.homepage || null,
    updatedAt: r.pushed_at,
  }))

await writeFile(
  out,
  `${JSON.stringify({ user: USER, fetchedAt: new Date().toISOString(), candidates }, null, 2)}\n`,
)
console.log(
  `${candidates.length} candidates written to github-candidates.json (${repos.length - candidates.length} left out)`,
)
