import { BriefcaseBusiness, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { usePrefs } from '@/features/preferences/store'
import { useMounted } from '@/hooks/useMounted'
import { scrollToTop } from '@/lib/scroll'

export function ModeToggle({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const mounted = useMounted()
  const mode = usePrefs((s) => s.mode)
  const setMode = usePrefs((s) => s.setMode)
  const recruiter = mounted && mode === 'recruiter'
  const label = recruiter ? t('prefs.toExperience') : t('prefs.toRecruiter')
  return (
    <button
      type="button"
      className={compact ? 'icon-btn' : 'btn btn-ghost'}
      aria-pressed={recruiter}
      aria-label={compact ? label : undefined}
      title={label}
      onClick={() => {
        setMode(recruiter ? 'experience' : 'recruiter')
        scrollToTop()
      }}
    >
      {recruiter ? <Sparkles size={18} aria-hidden /> : <BriefcaseBusiness size={18} aria-hidden />}
      {!compact && <span>{recruiter ? t('prefs.experience') : t('prefs.recruiter')}</span>}
    </button>
  )
}
