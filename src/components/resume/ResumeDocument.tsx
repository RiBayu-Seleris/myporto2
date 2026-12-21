import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { experience } from '@/data/experience'
import { featuredProjects } from '@/data/projects'
import { skillGroups } from '@/data/skills'
import { certificates, education } from '@/data/education'
import { L, formatMonth, formatRange } from '@/lib/content'
import { useLang } from '@/hooks/useLang'

/** One source for the Recruiter view and the printable /resume page. */
export function ResumeDocument({ headingLevel = 1 }: { headingLevel?: 1 | 2 }) {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const H = headingLevel === 1 ? 'h1' : 'h2'
  const Sub = headingLevel === 1 ? 'h2' : 'h3'
  const Item = headingLevel === 1 ? 'h3' : 'h4'
  const sectionCls = 'print-break-avoid border-t border-line pt-6 mt-8 print:mt-5 print:pt-4'
  const subCls = 'text-sm font-bold text-blue'

  return (
    <article className="mx-auto max-w-3xl">
      <header>
        <H className="text-3xl font-extrabold print:text-[24pt]">{profile.name}</H>
        <p className="mt-2 text-lg font-semibold">
          {L(profile.role, lang)},{' '}
          <span className="font-normal text-steel">{L(profile.roleSupport, lang).toLowerCase()}</span>
        </p>
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-steel">
          <span>{profile.location}</span>
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
          <a href={profile.linkedin} className="link" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/{profile.linkedinHandle}
          </a>
          <a href={profile.github} className="link" target="_blank" rel="noopener noreferrer">
            github.com/{profile.githubHandle}
          </a>
          {profile.available && <span className="font-semibold text-success">{t('status.available')}</span>}
        </p>
      </header>

      <section className={sectionCls} aria-labelledby="r-summary">
        <Sub id="r-summary" className={subCls}>
          {t('resume.summary')}
        </Sub>
        <p className="mt-3">{L(profile.summary, lang)}</p>
      </section>

      <section className={sectionCls} aria-labelledby="r-exp">
        <Sub id="r-exp" className={subCls}>
          {t('resume.experience')}
        </Sub>
        <ol className="mt-4 grid gap-6">
          {experience.map((e) => (
            <li key={e.id} className="print-break-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <Item className="text-base font-bold">
                  {L(e.role, lang)}, {e.org}
                </Item>
                <span className="text-sm text-steel">{formatRange(e.start, e.end, lang)}</span>
              </div>
              <ul className="mt-2 grid list-disc gap-1 pl-5 text-sm marker:text-blue">
                {e.highlights[lang].map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className={sectionCls} aria-labelledby="r-skills">
        <Sub id="r-skills" className={subCls}>
          {t('resume.skills')}
        </Sub>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[12rem_minmax(0,1fr)]">
          {skillGroups.map((g) => (
            <div key={g.id} className="contents">
              <dt className="font-semibold">{L(g.title, lang)}</dt>
              <dd className="text-steel">
                {g.skills
                  .map(
                    (s) =>
                      L(s.name, lang) +
                      (s.status === 'learned' ? ` (${t('expertise.learned').toLowerCase()})` : ''),
                  )
                  .join(', ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={sectionCls} aria-labelledby="r-projects">
        <Sub id="r-projects" className={subCls}>
          {t('resume.projects')}
        </Sub>
        <ul className="mt-4 grid gap-4">
          {featuredProjects.map((p) => (
            <li key={p.slug} className="print-break-avoid">
              <Item className="text-base font-bold">
                <Link to={to(`/projects/${p.slug}`)} className="link">
                  {L(p.name, lang)}
                </Link>{' '}
                <span className="text-sm font-normal text-steel">({t(`projects.${p.category}`)})</span>
              </Item>
              <p className="mt-1 text-sm">{L(p.summary, lang)}</p>
              <p className="mt-1 text-xs text-steel">{p.stack.join(', ')}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={sectionCls} aria-labelledby="r-edu">
        <Sub id="r-edu" className={subCls}>
          {t('resume.education')}
        </Sub>
        <p className="mt-3 font-semibold">{education.school}</p>
        <p className="text-sm">
          {L(education.degree, lang)}, {education.start}–{education.end}, {t('education.gpa')} {education.gpa}
        </p>
        <Sub className={`${subCls} mt-6`}>{t('resume.certificates')}</Sub>
        <ul className="mt-2 grid gap-1 text-sm">
          {certificates.map((c) => (
            <li key={c.title.en}>
              {L(c.title, lang)}{' '}
              <span className="text-steel">
                ({c.issuer}, {formatMonth(c.date, lang)})
              </span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
