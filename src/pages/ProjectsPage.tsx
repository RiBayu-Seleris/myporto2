import { useState } from 'react'
import { Link } from 'react-router'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { projects } from '@/data/projects'
import type { ProjectCategory } from '@/data/types'
import { L } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { CategoryTag } from '@/components/project/CategoryTag'
import { ProjectVisual } from '@/components/project/ProjectVisual'

type Filter = 'all' | ProjectCategory
const FILTERS: Filter[] = ['all', 'professional', 'collaborative', 'personal']

export default function ProjectsPage() {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')
  const list = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <div className="container-x pt-32 pb-24">
      <h1 className="text-3xl font-extrabold">{t('projects.pageTitle')}</h1>
      <p className="section-lead">{t('projects.pageLead')}</p>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <LayoutGroup>
          <div
            role="group"
            aria-label={t('projects.filterLabel')}
            className="flex flex-wrap gap-1 rounded-md border border-line bg-surface p-1"
          >
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`relative min-h-10 rounded-sm px-4 text-sm font-semibold ${filter === f ? 'text-on-blue' : 'text-steel hover:text-ink'}`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-sm bg-blue"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{t(`projects.${f}`)}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <p className="text-sm text-steel" aria-live="polite">
          {t('projects.count', { count: list.length })}
        </p>
      </div>

      <motion.ul layout={!reduced} className="mt-8 grid gap-5 md:grid-cols-2">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p) => (
            <motion.li
              key={p.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <Link
                to={to(`/projects/${p.slug}`)}
                className="panel spotlight group flex h-full flex-col overflow-hidden transition-colors hover:border-blue"
              >
                <ProjectVisual kind={p.visual} className="border-b border-line" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <CategoryTag category={p.category} />
                    <span className="text-xs text-steel">{L(p.period, lang)}</span>
                  </div>
                  <h2 className="mt-3 flex items-start justify-between gap-3 text-xl">
                    {L(p.name, lang)}
                    <ArrowUpRight
                      size={20}
                      aria-hidden
                      className="mt-1 shrink-0 text-steel transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue"
                    />
                  </h2>
                  <p className="mt-2 text-sm text-steel">{L(p.summary, lang)}</p>
                  <p className="mt-auto pt-4 text-xs text-steel">{p.stack.slice(0, 5).join(', ')}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
