import { useCallback, useEffect, useRef } from 'react'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { L } from '@/lib/content'
import { scrollToId } from '@/lib/scroll'
import { useLang } from '@/hooks/useLang'
import { useIsDesktop } from '@/hooks/useMediaQuery'
import { useMotionAllowed } from '@/hooks/useMotionAllowed'
import { useMounted } from '@/hooks/useMounted'
import { HeroVisual } from '@/components/three/HeroVisual'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'

export function Hero() {
  const { t } = useTranslation()
  const { lang } = useLang()
  const mounted = useMounted()
  const motionAllowed = useMotionAllowed() && mounted
  const desktop = useIsDesktop()
  const wrapper = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const invalidate = useRef<(() => void) | null>(null)
  const onInvalidate = useCallback((fn: (() => void) | null) => {
    invalidate.current = fn
    fn?.()
  }, [])

  // Desktop: the scene follows scroll while the hero stays pinned (sticky). Mobile: it plays once.
  useEffect(() => {
    if (!motionAllowed || !desktop) {
      progress.current = 1
      invalidate.current?.()
      return
    }
    let kill = () => {}
    let cancelled = false
    void import('@/lib/gsap').then(({ getGsap }) => {
      if (cancelled || !wrapper.current) return
      const { gsap, ScrollTrigger } = getGsap()
      const ctx = gsap.context(() => {
        const state = { v: 0 }
        const apply = () => {
          progress.current = state.v
          invalidate.current?.()
        }
        if (desktop) {
          ScrollTrigger.create({
            trigger: wrapper.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.6,
            onUpdate: (self) => {
              state.v = Math.min(1, self.progress * 1.25)
              apply()
            },
          })
          gsap.fromTo(
            state,
            { v: 0 },
            { v: 0.12, duration: 1.4, ease: 'power2.out', delay: 0.3, onUpdate: apply },
          )
        }
      }, wrapper)
      kill = () => ctx.revert()
    })
    return () => {
      cancelled = true
      kill()
    }
  }, [motionAllowed, desktop])

  const tall = motionAllowed && desktop

  return (
    <section
      id="home"
      ref={wrapper}
      aria-labelledby="hero-title"
      className={`relative ${tall ? 'lg:h-[175vh]' : ''}`}
    >
      <div
        className={`grid-bg grain relative overflow-hidden ${tall ? 'lg:sticky lg:top-0' : ''} flex min-h-[100svh] items-center`}
      >
        <div className="aurora" aria-hidden />
        <div className="container-x relative z-10 grid items-center gap-8 pt-28 pb-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6 lg:pt-24">
          <div className="max-w-xl">
            {profile.available && (
              <p
                className="hero-in inline-flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-1.5 text-sm text-steel"
                style={{ animationDelay: '60ms' }}
              >
                <span className="status-dot" aria-hidden />
                <span className="sr-only">{t('hero.eyebrowA11y')}: </span>
                {t('status.available')}
              </p>
            )}
            <h1
              id="hero-title"
              className={`mt-5 text-3xl font-extrabold lg:text-[clamp(3.5rem,5vw,4.75rem)] ${motionAllowed ? 'text-sheen' : ''}`}
            >
              {profile.name}
            </h1>
            <p className="hero-in mt-3 text-lg font-semibold" style={{ animationDelay: '120ms' }}>
              {L(profile.role, lang)}
              <span className="block text-base font-normal text-steel">{L(profile.roleSupport, lang)}</span>
            </p>
            <p className="hero-in mt-5 max-w-[40ch] text-steel" style={{ animationDelay: '180ms' }}>
              {L(profile.valueProp, lang)}
            </p>
            <div className="hero-in mt-7 flex flex-wrap gap-3" style={{ animationDelay: '240ms' }}>
              <a
                href="#projects"
                className="btn btn-primary"
                onClick={(e) => (e.preventDefault(), scrollToId('projects'))}
              >
                {t('actions.viewProjects')}
                <ArrowDown size={16} aria-hidden />
              </a>
              <a href={profile.cvUrl} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                <Download size={16} aria-hidden />
                {t('actions.downloadCv')}
              </a>
              <a
                href="#contact"
                className="btn btn-ghost"
                onClick={(e) => (e.preventDefault(), scrollToId('contact'))}
              >
                <Mail size={16} aria-hidden />
                {t('actions.contact')}
              </a>
            </div>
            <div className="hero-in mt-6 flex gap-1" style={{ animationDelay: '300ms' }}>
              <a
                className="icon-btn"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub ${t('a11y.external')}`}
              >
                <GithubIcon />
              </a>
              <a
                className="icon-btn"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`LinkedIn ${t('a11y.external')}`}
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>
          <div className="relative aspect-[1.25] w-full lg:aspect-[1.15]">
            <HeroVisual
              progress={progress}
              enabled={motionAllowed && desktop}
              play2d={motionAllowed && !desktop}
              onInvalidate={onInvalidate}
            />
            {tall && (
              <p
                className="absolute right-0 bottom-0 hidden items-center gap-2 text-xs text-steel lg:flex"
                aria-hidden
              >
                <ArrowDown size={14} />
                {t('hero.scrollHint')}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
