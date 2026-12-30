import { lazy, Suspense, useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { useEffectiveTheme } from '@/features/theme/theme'
import { useMounted } from '@/hooks/useMounted'
import { FlowFallback } from './FlowFallback'
import type { SceneColors } from './HeroScene'

const HeroScene = lazy(() => import('./HeroScene'))

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

function readColors(): SceneColors {
  const s = getComputedStyle(document.documentElement)
  const v = (n: string) => s.getPropertyValue(n).trim() || '#888'
  return {
    paper: v('--paper'),
    surface: v('--surface'),
    blue: v('--blue'),
    signal: v('--signal'),
    ink: v('--ink'),
    line: v('--line'),
  }
}

interface Props {
  progress: RefObject<number>
  /** WebGL scene (desktop, motion allowed). */
  enabled: boolean
  /** Play the 2D flow-to-interface change once (phones with motion allowed). */
  play2d: boolean
  onInvalidate: (fn: (() => void) | null) => void
}

/** Start WebGL only once the page is idle, so it never competes with first paint and input. */
function useIdle(active: boolean) {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    if (!active) return
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
    const start = () =>
      w.requestIdleCallback
        ? w.requestIdleCallback(() => setIdle(true), { timeout: 2500 })
        : window.setTimeout(() => setIdle(true), 900)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
  }, [active])
  return idle
}

export function HeroVisual({ progress, enabled, play2d, onInvalidate }: Props) {
  const { t } = useTranslation()
  const mounted = useMounted()
  const theme = useEffectiveTheme()
  const wrap = useRef<HTMLDivElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const invalidate = useRef<(() => void) | null>(null)
  const [visible, setVisible] = useState(true)
  const [ready, setReady] = useState(false)
  const [colors, setColors] = useState<SceneColors | null>(null)
  const idle = useIdle(mounted && enabled)
  const canRender = mounted && enabled && idle && hasWebGL()
  // The static picture is the flow diagram; on phones it assembles into the interface once.
  const [assembled, setAssembled] = useState(false)
  useEffect(() => {
    if (!play2d) return
    // Let the data dots run along the flow for a moment, then assemble the interface.
    const id = window.setTimeout(() => setAssembled(true), 2400)
    return () => window.clearTimeout(id)
  }, [play2d])

  useEffect(() => {
    if (!canRender) return
    // wait a frame so the new data-theme has applied
    const id = requestAnimationFrame(() => setColors(readColors()))
    return () => cancelAnimationFrame(id)
  }, [canRender, theme])

  useEffect(() => {
    const el = wrap.current
    if (!el || !canRender) return
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { rootMargin: '100px' })
    io.observe(el)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      pointer.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 }
      invalidate.current?.()
    }
    const onLeave = () => {
      pointer.current = { x: 0, y: 0 }
      invalidate.current?.()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    el.addEventListener('pointerleave', onLeave)
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [canRender])

  const handleReady = useCallback(
    (fn: () => void) => {
      invalidate.current = fn
      onInvalidate(fn)
      setReady(true)
    },
    [onInvalidate],
  )
  useEffect(() => () => onInvalidate(null), [onInvalidate])

  return (
    <div ref={wrap} className="relative h-full w-full" role="img" aria-label={t('a11y.heroVisual')}>
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${canRender && ready ? 'opacity-0' : 'opacity-100'}`}
        aria-hidden
      >
        <FlowFallback assembled={assembled} animate={play2d} />
      </div>
      {canRender && colors && (
        <Suspense fallback={null}>
          <div
            className={`scene-mask absolute inset-0 transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
          >
            <HeroScene
              progress={progress}
              pointer={pointer}
              colors={colors}
              dark={theme === 'dark'}
              onReady={handleReady}
              active={visible}
            />
          </div>
        </Suspense>
      )}
    </div>
  )
}
