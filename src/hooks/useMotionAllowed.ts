import { usePrefs } from '@/features/preferences/store'
import { useReducedMotion } from './useMediaQuery'

/** Heavy motion (smooth scroll, pinned sections, 3D) only in Experience mode without reduced-motion. */
export function useMotionAllowed() {
  const reduced = useReducedMotion()
  const mode = usePrefs((s) => s.mode)
  return !reduced && mode === 'experience'
}
