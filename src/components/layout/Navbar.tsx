import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { Command, Download, Menu } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { profile } from '@/data/profile'
import { useLang } from '@/hooks/useLang'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { usePrefs } from '@/features/preferences/store'
import { ThemeToggle } from '@/features/theme/ThemeToggle'
import { LanguageToggle } from '@/features/language/LanguageToggle'
import { ModeToggle } from '@/features/experience-mode/ModeToggle'
import { useCommandPalette } from '@/features/command-palette/store'
import { SectionLink } from './SectionLink'
import { NAV_SECTIONS } from './nav'

const MobileMenu = lazy(() => import('./MobileMenu'))

export function Navbar() {
  const { t } = useTranslation()
  const { to, basePath } = useLang()
  const reduced = useReducedMotion()
  const mode = usePrefs((s) => s.mode)
  const openPalette = useCommandPalette((s) => s.setOpen)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [menuLoaded, setMenuLoaded] = useState(false)
  const onHome = basePath === '/'
  const active = useActiveSection([...NAV_SECTIONS], onHome && mode === 'experience')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const transition = reduced ? { duration: 0 } : { type: 'spring' as const, stiffness: 320, damping: 34 }

  return (
    <header className="no-print fixed inset-x-0 top-0 z-[40] flex justify-center px-3 pt-3 md:px-4">
      <motion.nav
        aria-label={t('a11y.mainNav')}
        initial={false}
        animate={{
          maxWidth: scrolled ? 1120 : 1240,
          paddingTop: scrolled ? 8 : 12,
          paddingBottom: scrolled ? 8 : 12,
        }}
        transition={transition}
        className={`flex w-full items-center gap-2 rounded-md px-3 transition-[background-color,border-color,box-shadow] duration-300 md:px-4 ${
          scrolled ? 'glass' : 'border border-transparent'
        }`}
      >
        <Link
          to={to('/')}
          className="mr-auto flex min-h-11 items-center gap-2.5 rounded-sm pr-2 font-bold"
          title={t('a11y.home')}
        >
          <span
            aria-hidden
            className="grid size-8 place-items-center rounded-sm border border-blue text-xs font-extrabold text-blue"
          >
            {profile.initials}
          </span>
          <span className="sr-only whitespace-nowrap sm:not-sr-only">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_SECTIONS.map((id) => (
            <li key={id} className="relative">
              <SectionLink
                id={id}
                aria-current={active === id ? 'true' : undefined}
                className={`relative flex min-h-11 items-center rounded-sm px-2.5 text-sm font-medium whitespace-nowrap transition-colors ${
                  active === id ? 'text-ink' : 'text-steel hover:text-ink'
                }`}
              >
                {t(`nav.${id}`)}
                {active === id && (
                  <motion.span
                    layoutId="nav-active"
                    transition={transition}
                    className="absolute inset-x-3 bottom-1.5 h-0.5 rounded-full bg-signal"
                    aria-hidden
                  />
                )}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="icon-btn hidden md:inline-grid"
            onClick={() => openPalette(true)}
            aria-label={t('actions.commandPalette')}
            title={`${t('actions.commandPalette')} (Ctrl K)`}
          >
            <Command size={18} aria-hidden />
          </button>
          <LanguageToggle />
          <ThemeToggle />
          <div className="hidden xl:block">
            <ModeToggle compact />
          </div>
          <a
            href={profile.cvUrl}
            className="btn btn-primary ml-1 hidden md:inline-flex"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Download size={16} aria-hidden />
            {t('actions.downloadCv')}
          </a>
          <button
            ref={menuButton}
            type="button"
            className="icon-btn lg:hidden"
            onClick={() => {
              setMenuLoaded(true)
              setMenuOpen(true)
            }}
            aria-label={t('a11y.openMenu')}
            aria-expanded={menuOpen}
          >
            <Menu size={20} aria-hidden />
          </button>
        </div>
      </motion.nav>
      {menuLoaded && (
        <Suspense fallback={null}>
          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} active={active} returnFocus={menuButton} />
        </Suspense>
      )}
    </header>
  )
}
