import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { workflow } from '@/data/workflow'
import { L } from '@/lib/content'
import { useLang } from '@/hooks/useLang'
import { SectionHeader } from '@/components/ui/SectionHeader'

/** An interactive flow diagram: the same idea as the hero, at the scale of a working day. */
export function Workflow() {
  const { t } = useTranslation()
  const { lang } = useLang()
  const [active, setActive] = useState(0)
  const step = workflow[active]!
  return (
    <section id="workflow" aria-labelledby="workflow-title" className="section border-t border-line">
      <div className="container-x">
        <SectionHeader id="workflow" title={t('workflow.title')} lead={t('workflow.lead')} />
        <div className="grid-bg mt-10 rounded-lg border border-line p-4 md:p-8">
          <ol
            className="flex flex-col gap-3 lg:flex-row lg:items-stretch lg:gap-0"
            role="tablist"
            aria-label={t('workflow.title')}
          >
            {workflow.map((s, i) => (
              <li
                key={s.id}
                className="flex flex-col lg:flex-1 lg:flex-row lg:items-center"
                role="presentation"
              >
                <button
                  type="button"
                  role="tab"
                  id={`wf-tab-${s.id}`}
                  aria-selected={active === i}
                  aria-controls="wf-panel"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`glass min-h-14 w-full rounded-md px-4 py-3 text-left text-sm font-semibold transition-colors lg:min-h-20 ${
                    active === i ? '!border-blue !bg-blue text-on-blue' : 'hover:!border-blue'
                  }`}
                >
                  <span
                    className={`block text-xs font-medium ${active === i ? 'text-on-blue/80' : 'text-steel'}`}
                  >
                    {i + 1}/{workflow.length}
                  </span>
                  {L(s.title, lang)}
                </button>
                {i < workflow.length - 1 && (
                  <span
                    aria-hidden
                    className="mx-auto my-1 h-4 w-0.5 bg-line-strong lg:mx-2 lg:my-0 lg:h-0.5 lg:w-6 lg:shrink-0"
                  />
                )}
              </li>
            ))}
          </ol>
          <div
            id="wf-panel"
            role="tabpanel"
            aria-labelledby={`wf-tab-${step.id}`}
            className="mt-6 max-w-[64ch]"
          >
            <p className="text-lg">{L(step.text, lang)}</p>
            <p className="mt-2 text-sm text-steel">
              {t('workflow.evidence')}: {L(step.evidence, lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
