import { Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'
import i18n from '@/lib/i18n'
import { langFromPath } from '@/lib/content'
import { scrollToId, scrollToTop } from '@/lib/scroll'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { useSpotlight } from '@/hooks/useSpotlight'
import { useThemeEffect } from '@/features/theme/theme'
import { usePrefs } from '@/features/preferences/store'
import { SmoothScroll } from '@/features/motion/SmoothScroll'
import { CommandPaletteHost } from '@/features/command-palette/CommandPaletteHost'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from '@/components/ui/toast'
import HomePage from '@/pages/HomePage'

import { NotFoundPage, ProjectDetailPage, ProjectsPage, RecruiterPage, ResumePage } from '@/app/routes'

/** Language comes from the URL; this keeps i18next in step during render (works for prerender too). */
function useLangFromUrl() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  if (i18n.language !== lang) void i18n.changeLanguage(lang)
  useTranslation() // re-render on language change
}

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // wait for lazy content to render
      const t = window.setTimeout(() => scrollToId(id) || scrollToTop(), 60)
      return () => window.clearTimeout(t)
    }
    scrollToTop()
  }, [pathname, hash])
  return null
}

function Shell() {
  useLangFromUrl()
  useThemeEffect()
  useDocumentMeta()
  useSpotlight()
  const { t } = useTranslation()
  useEffect(() => {
    void usePrefs.persist.rehydrate()
  }, [])
  const page = (
    <Routes>
      {['', '/en'].map((p) => (
        <Route key={p || 'id'} path={p || '/'}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="resume" element={<ResumePage />} />
          <Route path="recruiter" element={<RecruiterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      ))}
    </Routes>
  )
  return (
    <>
      <a href="#main" className="sr-only-focusable btn btn-primary fixed top-3 left-3 z-[90]">
        {t('a11y.skip')}
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-[100svh]" />}>{page}</Suspense>
      </main>
      <Footer />
      <CommandPaletteHost />
      <Toaster />
      <SmoothScroll />
      <ScrollManager />
    </>
  )
}

export default function App() {
  return <Shell />
}
