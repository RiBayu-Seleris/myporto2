import { Link } from 'react-router'
import { ArrowUp, Mail } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { useLang } from '@/hooks/useLang'
import { scrollToTop } from '@/lib/scroll'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { SectionLink } from './SectionLink'
import { NAV_SECTIONS } from './nav'

export function Footer() {
  const { t } = useTranslation()
  const { to } = useLang()
  return (
    <footer className="no-print border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]">
        <div>
          <p className="text-lg font-bold">{profile.name}</p>
          <p className="mt-2 max-w-sm text-steel">{t('footer.tagline')}</p>
          <div className="mt-5 flex gap-1">
            <a
              className="icon-btn"
              href={`mailto:${profile.email}`}
              aria-label={`${t('contact.email')}: ${profile.email}`}
            >
              <Mail size={18} aria-hidden />
            </a>
            <a
              className="icon-btn"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub ${t('a11y.external')}`}
            >
              <GithubIcon />
            </a>
            <a
              className="icon-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn ${t('a11y.external')}`}
            >
              <LinkedinIcon />
            </a>
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
            {NAV_SECTIONS.map((id) => (
              <li key={id}>
                <SectionLink id={id} className="inline-flex min-h-10 items-center text-steel hover:text-ink">
                  {t(`nav.${id}`)}
                </SectionLink>
              </li>
            ))}
            <li>
              <Link
                to={to('/resume')}
                className="inline-flex min-h-10 items-center text-steel hover:text-ink"
              >
                {t('nav.resume')}
              </Link>
            </li>
            <li>
              <Link
                to={to('/projects')}
                className="inline-flex min-h-10 items-center text-steel hover:text-ink"
              >
                {t('actions.allProjects')}
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-start md:justify-end">
          <button type="button" className="btn btn-secondary" onClick={scrollToTop}>
            <ArrowUp size={16} aria-hidden />
            {t('actions.backToTop')}
          </button>
        </div>
      </div>
      <div className="container-x flex flex-wrap justify-between gap-2 border-t border-line py-6 text-xs text-steel">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>{t('footer.rights')}</span>
      </div>
    </footer>
  )
}
