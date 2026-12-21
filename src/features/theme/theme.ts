import { useEffect } from 'react'
import { usePrefs, type ThemePref } from '@/features/preferences/store'
import { useMediaQuery } from '@/hooks/useMediaQuery'

export type Theme = 'light' | 'dark'

export function resolveTheme(pref: ThemePref, systemDark: boolean): Theme {
  return pref === 'system' ? (systemDark ? 'dark' : 'light') : pref
}

export function useEffectiveTheme(): Theme {
  const pref = usePrefs((s) => s.theme)
  const systemDark = useMediaQuery('(prefers-color-scheme: dark)')
  return resolveTheme(pref, systemDark)
}

/** Keeps <html data-theme> in sync with the stored preference and the OS setting. */
export function useThemeEffect() {
  const theme = useEffectiveTheme()
  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.theme !== theme) root.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0f1424' : '#f4f6f9')
  }, [theme])
}

/** Switch theme with a short cross-fade. Uses the View Transitions API when present. */
export function switchTheme(next: Theme) {
  const apply = () => {
    usePrefs.getState().setTheme(next)
    document.documentElement.dataset.theme = next
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown }
  if (!reduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(apply)
    return
  }
  const root = document.documentElement
  if (!reduced) root.classList.add('theme-transition')
  apply()
  window.setTimeout(() => root.classList.remove('theme-transition'), 320)
}
