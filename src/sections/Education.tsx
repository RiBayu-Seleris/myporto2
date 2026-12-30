import { GraduationCap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { certificates, education } from '@/data/education'
import { L, formatMonth } from '@/lib/content'
import { useLang } from '@/hooks/useLang'

export function Education() {
  const { t } = useTranslation()
  const { lang } = useLang()
  return (
    <section id="education" aria-labelledby="education-title" className="section border-t border-line">
      <div className="container-x">
        <h2 id="education-title" className="section-title">
          {t('education.title')}
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <article className="panel spotlight grid-bg p-6 md:p-8">
            <GraduationCap size={28} aria-hidden className="text-blue" />
            <h3 className="mt-5 text-xl">{education.school}</h3>
            <p className="mt-1">{L(education.degree, lang)}</p>
            <dl className="mt-6 grid grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="text-steel">{lang === 'id' ? 'Periode' : 'Period'}</dt>
                <dd className="mt-1 font-semibold">
                  {education.start}–{education.end}
                </dd>
              </div>
              <div>
                <dt className="text-steel">{t('education.gpa')}</dt>
                <dd className="mt-1 font-semibold">{education.gpa}</dd>
              </div>
              <div>
                <dt className="text-steel">{lang === 'id' ? 'Lokasi' : 'Location'}</dt>
                <dd className="mt-1 font-semibold">{education.location}</dd>
              </div>
            </dl>
          </article>
          <div>
            <h3 className="text-lg">{t('education.certificates')}</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {certificates.map((c) => (
                <li
                  key={c.title.en}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"
                >
                  <span className="font-medium">{L(c.title, lang)}</span>
                  <span className="text-sm text-steel">
                    {c.issuer}, {formatMonth(c.date, lang)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
