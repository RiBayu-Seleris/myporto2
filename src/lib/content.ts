import type { Lang, Localized } from '@/data/types'

export const L = (value: string | Localized, lang: Lang): string =>
  typeof value === 'string' ? value : value[lang]

const MONTHS: Record<Lang, string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

/** "2025-06" -> "Jun 2025" */
export const formatMonth = (ym: string, lang: Lang) => {
  const [y, m] = ym.split('-')
  return `${MONTHS[lang][Number(m) - 1] ?? ''} ${y}`
}

export const formatRange = (start: string, end: string | null, lang: Lang) =>
  `${formatMonth(start, lang)} – ${end ? formatMonth(end, lang) : lang === 'id' ? 'sekarang' : 'present'}`

/** Path helpers: Indonesian lives at the root, English under /en. */
export const withLang = (path: string, lang: Lang) => {
  const clean = path === '/' ? '' : path
  if (lang === 'en') return clean ? `/en${clean}` : '/en'
  return clean || '/'
}

export const stripLang = (pathname: string) => {
  const p = pathname.replace(/^\/en(?=\/|$)/, '')
  return p === '' ? '/' : p
}

export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'id')
