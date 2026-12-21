import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { featuredProjects } from '@/data/projects'
import { useLang } from '@/hooks/useLang'
import { useIsDesktop } from '@/hooks/useMediaQuery'
import { useMotionAllowed } from '@/hooks/useMotionAllowed'
import { useMounted } from '@/hooks/useMounted'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { ProjectSlide } from '@/components/project/ProjectSlide'

export function Projects() {
  const { t } = useTranslation()
  const { to } = useLang()
  const mounted = useMounted()
  const desktop = useIsDesktop()
  const motion = useMotionAllowed()
  const horizontal = mounted && desktop && motion
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  // Desktop: pin the section and move the track sideways. It unpins as soon as the last slide is in view.
  useEffect(() => {
    if (!horizontal) return
    let revert = () => {}
    let cancelled = false
    void import('@/lib/gsap').then(({ getGsap }) => {
      if (cancelled || !section.current || !track.current) return
      const { gsap } = getGsap()
      const ctx = gsap.context(() => {
        const distance = () => Math.max(0, track.current!.scrollWidth - window.innerWidth + 64)
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })
      }, section)
      revert = () => ctx.revert()
    })
    return () => {
      cancelled = true
      revert()
    }
  }, [horizontal])

  return (
    <section
      id="projects"
      ref={section}
      aria-labelledby="projects-title"
      aria-roledescription="carousel"
      className="section overflow-hidden border-t border-line lg:min-h-screen"
    >
      <div className="container-x">
        <SectionHeader id="projects" title={t('projects.title')} lead={t('projects.lead')}>
          <Link to={to('/projects')} className="btn btn-secondary">
            {t('actions.allProjects')}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </SectionHeader>
        <p className="mt-3 text-xs text-steel">{t('projects.visualNote')}</p>
      </div>
      <div
        ref={track}
        className={`mt-10 flex gap-6 ${horizontal ? 'w-max pl-[max(20px,calc((100vw-1240px)/2+32px))] pr-8' : 'container-x flex-col'}`}
      >
        {featuredProjects.map((p, i) => (
          <ProjectSlide key={p.slug} project={p} index={i} total={featuredProjects.length} />
        ))}
      </div>
    </section>
  )
}
