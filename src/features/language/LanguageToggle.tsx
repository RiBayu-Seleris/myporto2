import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useLang } from '@/hooks/useLang'
import { withLang } from '@/lib/content'

/** Language lives in the URL (/ for Indonesian, /en for English), so switching is a link. */
export function LanguageToggle({ className = 'icon-btn text-xs font-bold' }: { className?: string }) {
  const { t } = useTranslation()
  const { lang, basePath } = useLang()
  const other = lang === 'id' ? 'en' : 'id'
  return (
    <Link
      to={withLang(basePath, other)}
      className={className}
      title={t('prefs.switchLanguage')}
      hrefLang={other}
      lang={other}
      preventScrollReset
    >
      {other.toUpperCase()}
      <span className="sr-only">, {t('prefs.switchLanguage')}</span>
    </Link>
  )
}
