import { Link, useParams } from 'react-router'
import { ArrowLeft, ArrowRight, ArrowUpRight, Share2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { projectBySlug, projects } from '@/data/projects'
import { L } from '@/lib/content'
import { copyText } from '@/lib/clipboard'
import { useLang } from '@/hooks/useLang'
import { useToast } from '@/components/ui/toast-store'
import { CategoryTag } from '@/components/project/CategoryTag'
import { ProjectVisual } from '@/components/project/ProjectVisual'
import NotFoundPage from './NotFoundPage'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-8 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-10">
      <h2 className="text-sm font-bold text-blue">{title}</h2>
      <div className="max-w-[66ch]">{children}</div>
    </section>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((i) => (
        <li key={i} className="grid grid-cols-[14px_minmax(0,1fr)] gap-2">
          <span aria-hidden className="mt-3 h-0.5 w-2.5 bg-blue" />
          {i}
        </li>
      ))}
    </ul>
  )
}

export default function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const toast = useToast((s) => s.show)
  const p = projectBySlug(slug)
  if (!p) return <NotFoundPage />

  const idx = projects.indexOf(p)
  const prev = projects[(idx - 1 + projects.length) % projects.length]!
  const next = projects[(idx + 1) % projects.length]!
  const related = projects
    .filter((o) => o.slug !== p.slug && o.stack.some((s) => p.stack.includes(s)))
    .sort(
      (a, b) =>
        b.stack.filter((s) => p.stack.includes(s)).length - a.stack.filter((s) => p.stack.includes(s)).length,
    )
    .slice(0, 3)

  const share = async () => {
    const url = window.location.href
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> }
    if (nav.share) {
      try {
        await nav.share({ title: L(p.name, lang), url })
        return
      } catch {
        /* fall back to copy */
      }
    }
    toast((await copyText(url)) ? t('actions.shared') : url)
  }

  return (
    <article className="pt-28 pb-20">
      <header className="container-x">
        <Link to={to('/projects')} className="btn btn-ghost -ml-3">
          <ArrowLeft size={16} aria-hidden />
          {t('actions.backToProjects')}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <CategoryTag category={p.category} />
          <span className="text-sm text-steel">{L(p.period, lang)}</span>
        </div>
        <h1 className="mt-4 max-w-[20ch] text-3xl font-extrabold">{L(p.name, lang)}</h1>
        <p className="mt-5 max-w-[56ch] text-lg text-steel">{L(p.summary, lang)}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.links?.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              {L(l.label, lang)}
              <ArrowUpRight size={16} aria-hidden />
              <span className="sr-only">{t('a11y.external')}</span>
            </a>
          ))}
          <button type="button" onClick={share} className="btn btn-secondary">
            <Share2 size={16} aria-hidden />
            {t('actions.share')}
          </button>
        </div>
      </header>

      <div className="container-x mt-12">
        <div className="grid-bg rounded-lg border border-line p-3 md:p-8">
          <ProjectVisual kind={p.visual} className="mx-auto max-w-3xl" />
        </div>
        <p className="mt-2 text-xs text-steel">{t('projects.visualNote')}</p>
      </div>

      <div className="container-x mt-12">
        <Block title={t('caseStudy.overview')}>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-steel">{t('projects.role')}</dt>
              <dd className="mt-1 font-semibold">{L(p.role, lang)}</dd>
            </div>
            <div>
              <dt className="text-sm text-steel">{t('projects.period')}</dt>
              <dd className="mt-1 font-semibold">{L(p.period, lang)}</dd>
            </div>
          </dl>
        </Block>
        {p.background && (
          <Block title={t('caseStudy.background')}>
            <p>{L(p.background, lang)}</p>
          </Block>
        )}
        {p.problem && (
          <Block title={t('caseStudy.problem')}>
            <p>{L(p.problem, lang)}</p>
          </Block>
        )}
        {p.objectives && (
          <Block title={t('caseStudy.objectives')}>
            <Bullets items={p.objectives[lang]} />
          </Block>
        )}
        <Block title={t('caseStudy.role')}>
          <Bullets items={p.contributions[lang]} />
        </Block>
        {p.approach && (
          <Block title={t('caseStudy.approach')}>
            <Bullets items={p.approach[lang]} />
          </Block>
        )}
        {p.challenges && (
          <Block title={t('caseStudy.challenges')}>
            <div className="grid gap-4">
              {p.challenges.map((c) => (
                <div key={c.problem.en} className="panel grid gap-3 p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-steel">{t('caseStudy.challenge')}</p>
                    <p className="mt-1">{L(c.problem, lang)}</p>
                  </div>
                  <div className="border-t border-line pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                    <p className="text-xs font-semibold text-blue">{t('caseStudy.solution')}</p>
                    <p className="mt-1">{L(c.solution, lang)}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>
        )}
        <Block title={t('caseStudy.stack')}>
          <ul className="flex flex-wrap gap-1.5">
            {p.stack.map((s) => (
              <li key={s} className="tag">
                {s}
              </li>
            ))}
          </ul>
        </Block>
        {p.category === 'professional' && (
          <p className="border-t border-line pt-6 text-sm text-steel">{t('caseStudy.confidential')}</p>
        )}
      </div>

      {related.length > 0 && (
        <section className="container-x mt-16" aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl">
            {t('caseStudy.related')}
          </h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  to={to(`/projects/${r.slug}`)}
                  className="panel block h-full p-5 transition-colors hover:border-blue"
                >
                  <CategoryTag category={r.category} />
                  <p className="mt-3 font-semibold">{L(r.name, lang)}</p>
                  <p className="mt-1 text-sm text-steel">{L(r.summary, lang)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav
        className="container-x mt-16 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
        aria-label={t('projects.pageTitle')}
      >
        <Link
          to={to(`/projects/${prev.slug}`)}
          className="panel flex min-h-16 items-center gap-3 p-4 hover:border-blue"
        >
          <ArrowLeft size={18} aria-hidden className="shrink-0 text-blue" />
          <span>
            <span className="block text-xs text-steel">{t('actions.previous')}</span>
            <span className="font-semibold">{L(prev.name, lang)}</span>
          </span>
        </Link>
        <Link
          to={to(`/projects/${next.slug}`)}
          className="panel flex min-h-16 items-center justify-end gap-3 p-4 text-right hover:border-blue"
        >
          <span>
            <span className="block text-xs text-steel">{t('actions.next')}</span>
            <span className="font-semibold">{L(next.name, lang)}</span>
          </span>
          <ArrowRight size={18} aria-hidden className="shrink-0 text-blue" />
        </Link>
      </nav>
    </article>
  )
}
