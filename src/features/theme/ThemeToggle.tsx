import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useMounted } from '@/hooks/useMounted'
import { switchTheme, useEffectiveTheme } from './theme'

export function ThemeToggle({ className = 'icon-btn' }: { className?: string }) {
  const { t } = useTranslation()
  const theme = useEffectiveTheme()
  const mounted = useMounted()
  const dark = mounted && theme === 'dark'
  return (
    <button
      type="button"
      className={className}
      onClick={() => switchTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? t('prefs.toLight') : t('prefs.toDark')}
      title={dark ? t('prefs.toLight') : t('prefs.toDark')}
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  )
}
