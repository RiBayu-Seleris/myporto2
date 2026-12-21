import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useLang } from '@/hooks/useLang'

export default function NotFoundPage() {
  const { t } = useTranslation()
  const { to } = useLang()
  return (
    <div className="grid-bg flex min-h-[80svh] items-center">
      <div className="container-x pt-24">
        <p className="text-sm font-semibold text-blue">404</p>
        <h1 className="mt-3 text-3xl font-extrabold">{t('notFound.title')}</h1>
        <p className="mt-4 max-w-[48ch] text-steel">{t('notFound.text')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to={to('/')} className="btn btn-primary">
            {t('actions.goHome')}
          </Link>
          <Link to={to('/projects')} className="btn btn-secondary">
            {t('actions.allProjects')}
          </Link>
        </div>
      </div>
    </div>
  )
}
