import { lazy, Suspense, useEffect, useState } from 'react'
import { useCommandPalette } from './store'

const CommandPalette = lazy(() => import('./CommandPalette'))

/** Listens for Ctrl/Cmd+K and loads the palette (cmdk + dialog) only when it is first opened. */
export function CommandPaletteHost() {
  const open = useCommandPalette((s) => s.open)
  const setOpen = useCommandPalette((s) => s.setOpen)
  const [loaded, setLoaded] = useState(false)
  if (open && !loaded) setLoaded(true) // remember that it was opened once (render-time state update)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(!useCommandPalette.getState().open)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setOpen])
  return loaded ? (
    <Suspense fallback={null}>
      <CommandPalette />
    </Suspense>
  ) : null
}
