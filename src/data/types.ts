export type Lang = 'id' | 'en'
export type Localized = Record<Lang, string>
export type LocalizedList = Record<Lang, string[]>

export type ProjectCategory = 'professional' | 'personal' | 'collaborative'
export type VisualKind =
  'road' | 'claim' | 'chart' | 'migration' | 'flow' | 'motion' | 'gov' | 'app' | 'process' | 'command'

export interface Link {
  label: Localized
  href: string
}

export interface Challenge {
  problem: Localized
  solution: Localized
}

export interface Project {
  slug: string
  name: string | Localized
  category: ProjectCategory
  featured: boolean
  /** Has enough verified material for a full case study page. */
  caseStudy: boolean
  period: Localized
  role: Localized
  /** One sentence for cards and lists. */
  summary: Localized
  background?: Localized
  problem?: Localized
  objectives?: LocalizedList
  /** What Rian did. Sourced from the CV, the old portfolio, or the repository history. */
  contributions: LocalizedList
  approach?: LocalizedList
  challenges?: Challenge[]
  stack: string[]
  links?: Link[]
  visual: VisualKind
}

export interface Experience {
  id: string
  kind: 'work' | 'organization'
  role: Localized
  org: string
  location: string
  start: string // YYYY-MM
  end: string | null
  summary: Localized
  highlights: LocalizedList
  stack: string[]
  projects: string[] // project slugs
}

export interface SkillGroup {
  id: string
  title: Localized
  description: Localized
  skills: Skill[]
}

export interface Skill {
  name: string | Localized
  /** used = applied in a listed project or role; learned = studied (e.g. certificate) but not shown in a project. */
  status: 'used' | 'learned'
  projects: string[]
  evidence?: Localized
}
