import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { experience } from '@/data/experience'
import { projectBySlug } from '@/data/projects'
import { L, formatRange } from '@/lib/content'
import { scrollToId } from '@/lib/scroll'
import { useLang } from '@/hooks/useLang'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { SectionHeader } from '@/components/ui/SectionHeader'

export function Experience() {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(experience.map((e) => [e.id, e.kind === 'work'])),
  )

  useEffect(() => {
    const els = experience
      .map((e) => document.getElementById(`exp-${e.id}`))
      .filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(els.indexOf(en.target as HTMLElement))
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="experience" aria-labelledby="experience-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader id="experience" title={t('experience.title')} lead={t('experience.lead')} />
        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-16">
          {/* Sticky timeline (desktop) */}
          <nav aria-label={t('experience.title')} className="hidden lg:block">
            <ol className="sticky top-28">
              {experience.map((e, i) => {
                const done = i <= active
                return (
                  <li key={e.id} className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-4">
                    <span className="flex flex-col items-center" aria-hidden>
                      <span
                        className={`mt-1.5 size-3.5 shrink-0 rounded-full border-2 transition-colors duration-300 ${
                          i === active
                            ? 'border-blue bg-blue'
                            : done
                              ? 'border-blue bg-paper'
                              : 'border-line-strong bg-paper'
                        }`}
                      />
                      {i < experience.length - 1 && (
                        <span className="my-2 w-0.5 flex-1 rounded-full bg-line">
                          <span
                            className="block w-full rounded-full bg-blue transition-[height] duration-500"
                            style={{ height: i < active ? '100%' : '0%' }}
                          />
                        </span>
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToId(`exp-${e.id}`)}
                      aria-current={i === active ? 'step' : undefined}
                      className={`mb-6 min-h-11 rounded-sm text-left transition-colors ${i === active ? 'text-ink' : 'text-steel hover:text-ink'}`}
                    >
                      <span className="block text-xs">{formatRange(e.start, e.end, lang)}</span>
                      <span className="block font-semibold leading-snug">{L(e.role, lang)}</span>
                      <span className="block text-sm">{e.org}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          <ol className="grid gap-6">
            {experience.map((e, i) => {
              const isOpen = !!open[e.id]
              return (
                <li key={e.id} id={`exp-${e.id}`} className="relative scroll-mt-28 pl-8 lg:pl-0">
                  {/* Mobile timeline: dot, then a line that stops short of the next dot */}
                  <span
                    aria-hidden
                    className="absolute top-2 left-0 size-3.5 rounded-full border-2 border-blue bg-paper lg:hidden"
                  />
                  {i < experience.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-8 bottom-[-14px] left-[6px] w-0.5 rounded-full bg-line lg:hidden"
                    />
                  )}
                  <article className="panel spotlight p-6 md:p-8">
                    <header className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm text-steel">
                          {formatRange(e.start, e.end, lang)}, {e.location}
                        </p>
                        <h3 className="mt-1 text-xl">{L(e.role, lang)}</h3>
                        <p className="mt-0.5 font-medium">{e.org}</p>
                      </div>
                      <span className={`tag ${e.kind === 'work' ? 'tag-blue' : 'tag-dashed'}`}>
                        {e.kind === 'work' ? t('experience.work') : t('experience.organization')}
                      </span>
                    </header>
                    <p className="mt-4 max-w-[62ch] text-steel">{L(e.summary, lang)}</p>
                    <button
                      type="button"
                      className="btn btn-ghost mt-3 -ml-3"
                      aria-expanded={isOpen}
                      aria-controls={`exp-${e.id}-details`}
                      onClick={() => setOpen((o) => ({ ...o, [e.id]: !isOpen }))}
                    >
                      {isOpen ? t('experience.showLess') : t('experience.showMore')}
                      <ChevronDown
                        size={16}
                        aria-hidden
                        className={`transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`exp-${e.id}-details`}
                          initial={reduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-2 grid max-w-[66ch] gap-2">
                            {e.highlights[lang].map((h) => (
                              <li key={h} className="grid grid-cols-[14px_minmax(0,1fr)] gap-2 text-sm">
                                <span aria-hidden className="mt-2 h-0.5 w-2.5 bg-blue" />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-5 text-xs font-semibold text-steel">{t('experience.tools')}</p>
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {e.stack.map((s) => (
                              <li key={s} className="tag">
                                {s}
                              </li>
                            ))}
                          </ul>
                          {e.projects.length > 0 && (
                            <>
                              <p className="mt-5 text-xs font-semibold text-steel">
                                {t('experience.relatedProjects')}
                              </p>
                              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                                {e.projects.map((slug) => {
                                  const p = projectBySlug(slug)
                                  return p ? (
                                    <li key={slug}>
                                      <Link
                                        to={to(`/projects/${slug}`)}
                                        className="link inline-flex min-h-9 items-center text-sm"
                                      >
                                        {L(p.name, lang)}
                                      </Link>
                                    </li>
                                  ) : null
                                })}
                              </ul>
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
