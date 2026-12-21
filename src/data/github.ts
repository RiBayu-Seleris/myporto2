/**
 * Curated public repositories (build-time data, reviewed by hand).
 * Rules: never include a repository whose name contains "up2date" (any case); no aggregate statistics.
 * Regenerate candidates with `npm run github:data`, then curate this list.
 */
export interface RepoEntry {
  name: string
  project: string // project slug
  language: string
  description: { id: string; en: string }
  updated: string // YYYY-MM
}

export const githubCuratedAt = '2026-12-20'

export const repos: RepoEntry[] = [
  {
    name: 'drive-lp',
    project: 'drive-landing-page',
    language: 'TypeScript',
    updated: '2026-11',
    description: {
      id: 'Landing page DRIVE dengan perjalanan WebGL berbasis scroll.',
      en: 'DRIVE landing page with a scroll-driven WebGL journey.',
    },
  },
  {
    name: 'AutoClaim-V1',
    project: 'autoclaim-webapp',
    language: 'TypeScript',
    updated: '2026-08',
    description: {
      id: 'Webapp klaim kendaraan, React dan TypeScript strict.',
      en: 'Vehicle claims webapp in React and strict TypeScript.',
    },
  },
  {
    name: 'admin-autoclaim',
    project: 'autoclaim-webapp',
    language: 'TypeScript',
    updated: '2026-09',
    description: {
      id: 'Dashboard admin AutoClaim dengan Next.js.',
      en: 'AutoClaim admin dashboard with Next.js.',
    },
  },
  {
    name: 'SelicaUpdated',
    project: 'selica-landing-page',
    language: 'Vue',
    updated: '2026-09',
    description: {
      id: 'Landing page SELICA dengan grafik dan dua bahasa.',
      en: 'SELICA landing page with charts and two languages.',
    },
  },
  {
    name: 'scc-v2',
    project: 'insurance-backoffice-migration',
    language: 'Vue',
    updated: '2026-08',
    description: {
      id: 'Backoffice asuransi sebagai SPA Vue 3.',
      en: 'Insurance back office as a Vue 3 SPA.',
    },
  },
  {
    name: 'Takaful-BO',
    project: 'insurance-backoffice-migration',
    language: 'Vue',
    updated: '2026-07',
    description: {
      id: 'Backoffice takaful yang dibangun ulang dengan Vue 3.',
      en: 'Takaful back office rebuilt with Vue 3.',
    },
  },
  {
    name: 'SalvionLp',
    project: 'salvion-ai',
    language: 'JavaScript',
    updated: '2026-05',
    description: {
      id: 'Prototype landing page dengan motion berbasis scroll.',
      en: 'Landing page prototype with scroll-based motion.',
    },
  },
]

export const isExcludedRepo = (name: string) => /up2date/i.test(name)
