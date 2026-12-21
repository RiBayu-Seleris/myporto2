import { describe, expect, it } from 'vitest'
import { formatMonth, formatRange, langFromPath, stripLang, withLang } from '@/lib/content'
import { resolveTheme } from '@/features/theme/theme'

describe('language paths', () => {
  it('maps Indonesian to the root and English to /en', () => {
    expect(withLang('/', 'id')).toBe('/')
    expect(withLang('/', 'en')).toBe('/en')
    expect(withLang('/projects', 'en')).toBe('/en/projects')
    expect(stripLang('/en/projects/x')).toBe('/projects/x')
    expect(stripLang('/en')).toBe('/')
    expect(langFromPath('/en/resume')).toBe('en')
    expect(langFromPath('/english')).toBe('id')
  })
})

describe('dates', () => {
  it('formats months and open ranges per language', () => {
    expect(formatMonth('2025-06', 'id')).toBe('Jun 2025')
    expect(formatMonth('2021-10', 'id')).toBe('Okt 2021')
    expect(formatRange('2025-06', null, 'en')).toBe('Jun 2025 – present')
    expect(formatRange('2023-06', '2024-01', 'id')).toBe('Jun 2023 – Jan 2024')
  })
})

describe('theme', () => {
  it('follows the system until the visitor picks one', () => {
    expect(resolveTheme('system', true)).toBe('dark')
    expect(resolveTheme('system', false)).toBe('light')
    expect(resolveTheme('light', true)).toBe('light')
  })
})
