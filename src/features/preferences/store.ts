import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export type ThemePref = 'system' | 'light' | 'dark'
export type ViewMode = 'experience' | 'recruiter'

interface Prefs {
  theme: ThemePref
  mode: ViewMode
  setTheme: (t: ThemePref) => void
  setMode: (m: ViewMode) => void
}

/** localStorage can throw (private mode, sandboxed frames). Fall back to memory. */
const safeStorage = () => {
  try {
    const k = '__t'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return window.localStorage
  } catch {
    const mem = new Map<string, string>()
    return {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => void mem.set(k, v),
      removeItem: (k: string) => void mem.delete(k),
    }
  }
}

export const PREFS_KEY = 'rba-prefs'

export const usePrefs = create<Prefs>()(
  persist(
    (set) => ({
      theme: 'system',
      mode: 'experience',
      setTheme: (theme) => set({ theme }),
      setMode: (mode) => set({ mode }),
    }),
    {
      name: PREFS_KEY,
      version: 1,
      storage: createJSONStorage(() =>
        typeof window === 'undefined' ? (undefined as never) : safeStorage(),
      ),
      partialize: (s) => ({ theme: s.theme, mode: s.mode }),
      skipHydration: typeof window === 'undefined',
    },
  ),
)
