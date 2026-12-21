import { describe, expect, it } from 'vitest'
import { projects } from '@/data/projects'
import { projectSources } from '@/data/sources'
import { experience } from '@/data/experience'
import { skillGroups } from '@/data/skills'
import { isExcludedRepo, repos } from '@/data/github'
import id from '@/locales/id/common.json'
import en from '@/locales/en/common.json'

const slugs = new Set(projects.map((p) => p.slug))
const keys = (o: object, p = ''): string[] =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]))

describe('content rules', () => {
  it('never includes Up2Date repositories or excluded projects', () => {
    expect(repos.some((r) => isExcludedRepo(r.name))).toBe(false)
    const all = JSON.stringify({ projects, repos }).toLowerCase()
    expect(all).not.toContain('up2date')
    expect(all).not.toContain('seleris-3d')
    expect(all).not.toContain('seleris.ai/')
  })

  it('flags names containing Up2Date in any case', () => {
    expect(isExcludedRepo('SeledocLpUp2Date')).toBe(true)
    expect(isExcludedRepo('selerisUP2DATE')).toBe(true)
    expect(isExcludedRepo('drive-lp')).toBe(false)
  })

  it('has unique project slugs and a source for every project', () => {
    expect(slugs.size).toBe(projects.length)
    for (const p of projects) expect(projectSources[p.slug]?.length).toBeGreaterThan(0)
  })

  it('keeps maintainer notes out of the app', () => {
    const files = import.meta.glob<string>('/src/**/*.{ts,tsx}', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    expect(Object.keys(files).length).toBeGreaterThan(20)
    for (const [file, code] of Object.entries(files)) expect(code, file).not.toContain('@/data/sources')
  })

  it('only references projects that exist', () => {
    for (const e of experience) for (const s of e.projects) expect(slugs.has(s), `${e.id} -> ${s}`).toBe(true)
    for (const g of skillGroups)
      for (const s of g.skills) for (const ref of s.projects) expect(slugs.has(ref), ref).toBe(true)
    for (const r of repos) expect(slugs.has(r.project), r.name).toBe(true)
  })

  it('backs every used skill with a project or a role', () => {
    for (const g of skillGroups)
      for (const s of g.skills)
        if (s.status === 'used')
          expect(s.projects.length > 0 || !!s.evidence, JSON.stringify(s.name)).toBe(true)
  })

  it('has every content field in both languages', () => {
    for (const p of projects) {
      expect(p.contributions.id.length).toBe(p.contributions.en.length)
      expect(p.summary.id && p.summary.en).toBeTruthy()
    }
    for (const e of experience) expect(e.highlights.id.length).toBe(e.highlights.en.length)
  })

  it('keeps Indonesian and English UI strings in sync', () => {
    expect(keys(id).sort()).toEqual(keys(en).sort())
  })

  it('uses only skill percentages or statistics that are not invented', () => {
    expect(JSON.stringify({ projects, skillGroups })).not.toMatch(/\d+\s?%/)
  })
})
