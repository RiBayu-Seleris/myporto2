import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Project } from '@/data/types'
import { L } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { CategoryTag } from './CategoryTag'
import { ProjectVisual } from './ProjectVisual'

export function ProjectSlide({ project, index, total }: { project: Project; index: number; total: number }) {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const href = to(`/projects/${project.slug}`)
  return (
    <article
      aria-roledescription="slide"
      aria-label={`${index + 1} / ${total}: ${L(project.name, lang)}`}
      className="panel spotlight grid w-full shrink-0 gap-6 overflow-hidden p-5 md:p-8 lg:w-[min(1080px,82vw)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-10"
    >
      <div className="order-2 lg:order-1">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryTag category={project.category} />
          <span className="text-sm text-steel">{L(project.period, lang)}</span>
        </div>
        <h3 className="mt-4 text-2xl">{L(project.name, lang)}</h3>
        <p className="mt-1 text-sm font-medium text-steel">
          {t('projects.role')}: {L(project.role, lang)}
        </p>
        <p className="mt-4 max-w-[48ch]">{L(project.summary, lang)}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t('projects.stack')}>
          {project.stack.slice(0, 6).map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
        <Link to={href} className="btn btn-primary mt-7">
          {project.caseStudy ? t('actions.viewCaseStudy') : t('actions.viewDetail')}
          <ArrowUpRight size={16} aria-hidden />
        </Link>
      </div>
      <Link to={href} tabIndex={-1} aria-hidden className="order-1 block lg:order-2">
        <ProjectVisual kind={project.visual} />
      </Link>
    </article>
  )
}
