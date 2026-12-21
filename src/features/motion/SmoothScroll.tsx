import { useEffect } from 'react'
import { useMotionAllowed } from '@/hooks/useMotionAllowed'
import { setLenis } from '@/lib/scroll'

/**
 * Lenis owns the scroll position; GSAP ScrollTrigger reads it.
 * Loaded only in Experience mode without reduced motion, and torn down otherwise.
 */
export function SmoothScroll() {
  const allowed = useMotionAllowed()
  useEffect(() => {
    if (!allowed) return
    let cancelled = false
    let cleanup = () => {}
    void Promise.all([import('lenis'), import('@/lib/gsap')]).then(([{ default: Lenis }, { getGsap }]) => {
      if (cancelled) return
      const { gsap, ScrollTrigger } = getGsap()
      const lenis = new Lenis({ duration: 1.05, anchors: false, autoRaf: false })
      setLenis(lenis)
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      cleanup = () => {
        gsap.ticker.remove(tick)
        lenis.destroy()
        setLenis(null)
      }
    })
    return () => {
      cancelled = true
      cleanup()
    }
  }, [allowed])
  return null
}
