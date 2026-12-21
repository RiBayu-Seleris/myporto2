import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { githubCuratedAt, isExcludedRepo, repos } from '@/data/github'
import { profile } from '@/data/profile'
import { projectBySlug } from '@/data/projects'
import { L, formatMonth } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { GithubIcon } from '@/components/ui/BrandIcons'

const LANG_COLOR: Record<string, string> = {
  TypeScript: 'var(--blue)',
  Vue: 'var(--success)',
  JavaScript: 'var(--signal)',
}

export function GitHub() {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const list = repos.filter((r) => !isExcludedRepo(r.name))
  const curated = new Date(githubCuratedAt).toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
  return (
    <section id="github" aria-labelledby="github-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader id="github" title={t('github.title')} lead={t('github.lead')}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            <GithubIcon size={16} />
            {t('github.profile')}
            <span className="sr-only">{t('a11y.external')}</span>
          </a>
        </SectionHeader>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {list.map((r) => {
            const p = projectBySlug(r.project)
            return (
              <li
                key={r.name}
                className="grid gap-2 py-5 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,10rem)_minmax(0,6rem)] md:items-center md:gap-6"
              >
                <p className="font-semibold break-words">{r.name}</p>
                <p className="text-sm text-steel">
                  {L(r.description, lang)}{' '}
                  {p && (
                    <Link to={to(`/projects/${p.slug}`)} className="link text-ink">
                      {L(p.name, lang)}
                    </Link>
                  )}
                </p>
                <p className="flex items-center gap-2 text-sm">
                  <span
                    aria-hidden
                    className="size-2.5 rounded-full"
                    style={{ background: LANG_COLOR[r.language] ?? 'var(--steel)' }}
                  />
                  {r.language}
                </p>
                <p className="text-sm text-steel md:text-right">{formatMonth(r.updated, lang)}</p>
              </li>
            )
          })}
        </ul>
        <p className="mt-4 text-xs text-steel">{t('github.curated', { date: curated })}</p>
      </div>
    </section>
  )
}
