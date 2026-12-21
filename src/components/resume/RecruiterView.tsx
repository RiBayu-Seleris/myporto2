import { Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePrefs } from '@/features/preferences/store'
import { ResumeDocument } from '@/components/resume/ResumeDocument'
import { ResumeActions } from '@/components/resume/ResumeActions'
import { scrollToTop } from '@/lib/scroll'

/** Recruiter mode: everything important on one calm page, no 3D, no pinned sections. */
export function RecruiterView() {
  const { t } = useTranslation()
  const setMode = usePrefs((s) => s.setMode)
  return (
    <div className="container-x pt-28 pb-20">
      <div className="no-print mx-auto mb-10 flex max-w-3xl flex-wrap items-center justify-between gap-4 rounded-md border border-line bg-surface p-4">
        <p className="text-sm text-steel">{t('resume.recruiterIntro')}</p>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            setMode('experience')
            scrollToTop()
          }}
        >
          <Sparkles size={16} aria-hidden />
          {t('prefs.toExperience')}
        </button>
      </div>
      <div className="mx-auto mb-8 max-w-3xl">
        <ResumeActions />
      </div>
      <ResumeDocument />
    </div>
  )
}
