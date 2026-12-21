import type { RefObject } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { profile } from '@/data/profile'
import { useLang } from '@/hooks/useLang'
import { useReducedMotion } from '@/hooks/useMediaQuery'
import { ThemeToggle } from '@/features/theme/ThemeToggle'
import { LanguageToggle } from '@/features/language/LanguageToggle'
import { ModeToggle } from '@/features/experience-mode/ModeToggle'
import { useCommandPalette } from '@/features/command-palette/store'
import { SectionLink } from './SectionLink'
import { NAV_SECTIONS } from './nav'

export default function MobileMenu({
  open,
  onOpenChange,
  active,
  returnFocus,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  active: string | null
  returnFocus: RefObject<HTMLButtonElement | null>
}) {
  const { t } = useTranslation()
  const { to } = useLang()
  const reduced = useReducedMotion()
  const openPalette = useCommandPalette((s) => s.setOpen)
  const close = () => onOpenChange(false)
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>
            <Dialog.Content
              asChild
              forceMount
              onCloseAutoFocus={(e) => {
                e.preventDefault()
                returnFocus.current?.focus({ preventScroll: true })
              }}
            >
              <motion.div
                className="glass fixed inset-x-3 top-3 z-[70] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-lg p-4"
                initial={reduced ? false : { opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between">
                  <Dialog.Title className="text-base font-bold">{profile.name}</Dialog.Title>
                  <Dialog.Close className="icon-btn" aria-label={t('a11y.closeMenu')}>
                    <X size={20} aria-hidden />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">{t('a11y.mainNav')}</Dialog.Description>
                <ul className="mt-3 grid gap-1">
                  {NAV_SECTIONS.map((id) => (
                    <li key={id}>
                      <SectionLink
                        id={id}
                        onNavigate={close}
                        aria-current={active === id ? 'true' : undefined}
                        className={`flex min-h-12 items-center rounded-sm px-3 text-lg font-semibold ${active === id ? 'bg-blue-soft text-blue' : ''}`}
                      >
                        {t(`nav.${id}`)}
                      </SectionLink>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={to('/resume')}
                      onClick={close}
                      className="flex min-h-12 items-center rounded-sm px-3 text-lg font-semibold"
                    >
                      {t('nav.resume')}
                    </Link>
                  </li>
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <LanguageToggle className="btn btn-secondary" />
                  <ThemeToggle className="btn btn-secondary" />
                  <ModeToggle />
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      close()
                      openPalette(true)
                    }}
                  >
                    <Search size={16} aria-hidden />
                    {t('actions.commandPalette')}
                  </button>
                </div>
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-4 w-full"
                >
                  <Download size={16} aria-hidden />
                  {t('actions.downloadCv')}
                </a>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  )
}
