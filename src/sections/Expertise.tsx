import { useId, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { skillGroups } from '@/data/skills'
import { projectBySlug } from '@/data/projects'
import type { Skill } from '@/data/types'
import { L } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { SectionHeader } from '@/components/ui/SectionHeader'

const SPANS: Record<string, string> = {
  frontend: 'lg:col-span-7',
  motion: 'lg:col-span-5',
  state: 'lg:col-span-4',
  backend: 'lg:col-span-4',
  analysis: 'lg:col-span-4',
  tools: 'lg:col-span-7',
  ai: 'lg:col-span-5',
}

export function Expertise() {
  const { t } = useTranslation()
  const { lang, to } = useLang()
  const [selected, setSelected] = useState<{ group: string; skill: Skill } | null>(null)
  const panelId = useId()
  const name = (s: Skill) => L(s.name, lang)

  return (
    <section id="expertise" aria-labelledby="expertise-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader id="expertise" title={t('expertise.title')} lead={t('expertise.lead')} />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {skillGroups.map((g, gi) => (
            <li
              key={g.id}
              className={`panel spotlight flex flex-col p-6 ${SPANS[g.id] ?? ''} ${gi === 0 ? 'grid-bg' : ''}`}
            >
              <h3 className="text-lg">{L(g.title, lang)}</h3>
              <p className="mt-1 text-sm text-steel">{L(g.description, lang)}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => {
                  const on = selected?.group === g.id && name(selected.skill) === name(s)
                  return (
                    <li key={name(s)}>
                      <button
                        type="button"
                        aria-pressed={on}
                        aria-controls={panelId}
                        onClick={() => setSelected(on ? null : { group: g.id, skill: s })}
                        className={`min-h-10 rounded-sm border px-3 text-sm font-medium transition-colors ${
                          on
                            ? 'border-blue bg-blue text-on-blue'
                            : s.status === 'learned'
                              ? 'border-dashed border-line-strong text-steel hover:border-blue'
                              : 'border-line bg-surface hover:border-blue'
                        }`}
                      >
                        {name(s)}
                        {s.status === 'learned' && (
                          <span className="sr-only"> ({t('expertise.learned')})</span>
                        )}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </li>
          ))}
        </ul>

        <div
          id={panelId}
          aria-live="polite"
          className="mt-4 rounded-md border border-line bg-surface p-5 text-sm"
        >
          {!selected ? (
            <p className="text-steel">{t('expertise.pick')}</p>
          ) : (
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <p className="font-semibold">{name(selected.skill)}</p>
              {selected.skill.status === 'learned' && (
                <span className="tag tag-dashed">{t('expertise.learned')}</span>
              )}
              <span className="text-steel">
                {selected.skill.projects.length
                  ? t('expertise.usedIn')
                  : selected.skill.status === 'learned'
                    ? ''
                    : t('expertise.noProject')}
              </span>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {selected.skill.projects.map((slug) => {
                  const p = projectBySlug(slug)
                  return p ? (
                    <li key={slug}>
                      <Link to={to(`/projects/${slug}`)} className="link">
                        {L(p.name, lang)}
                      </Link>
                    </li>
                  ) : null
                })}
                {selected.skill.evidence && (
                  <li className="text-steel">{L(selected.skill.evidence, lang)}</li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
