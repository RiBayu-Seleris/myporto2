import { useTranslation } from 'react-i18next'
import { education } from '@/data/education'
import { experience } from '@/data/experience'
import { L, formatRange } from '@/lib/content'
import { useLang } from '@/hooks/useLang'

export function Overview() {
  const { t } = useTranslation()
  const { lang } = useLang()
  const work = experience.filter((e) => e.kind === 'work')
  const facts = [
    { label: t('overview.focus'), value: [t('overview.focusValue')] },
    {
      label: t('overview.experience'),
      value: work.map(
        (e) => `${L(e.role, lang)}, ${e.org.replace('PT ', '')} (${formatRange(e.start, e.end, lang)})`,
      ),
    },
    {
      label: t('overview.education'),
      value: [`${L(education.degree, lang)}`, `${education.school}, ${education.start}–${education.end}`],
    },
    { label: t('overview.stack'), value: ['Vue 3, React, TypeScript', 'Tailwind CSS, Three.js, GSAP'] },
  ]
  return (
    <section aria-labelledby="overview-title" className="border-y border-line bg-surface">
      <h2 id="overview-title" className="sr-only">
        {t('overview.title')}
      </h2>
      <dl className="container-x grid gap-px py-2 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div
            key={f.label}
            className="py-6 sm:pr-6 lg:border-l lg:border-line lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
          >
            <dt className="text-sm font-semibold text-blue">{f.label}</dt>
            {f.value.map((v) => (
              <dd key={v} className="mt-1.5 text-sm leading-relaxed">
                {v}
              </dd>
            ))}
          </div>
        ))}
      </dl>
    </section>
  )
}
