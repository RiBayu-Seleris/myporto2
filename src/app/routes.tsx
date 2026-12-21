import { lazy, type ComponentType } from 'react'
import { stripLang } from '@/lib/content'

type Loader = () => Promise<{ default: ComponentType }>

/**
 * A lazy page that can be loaded ahead of hydration. Once its module is in, it renders straight away
 * instead of suspending, so a prerendered page hydrates in one pass with no mismatch.
 */
function lazyPage(loader: Loader) {
  let Loaded: ComponentType | null = null
  const load = () =>
    loader().then((m) => {
      Loaded = m.default
      return m
    })
  const Lazy = lazy(load)
  function Page() {
    return Loaded ? <Loaded /> : <Lazy />
  }
  Page.preload = load
  return Page
}

export const ProjectsPage = lazyPage(() => import('@/pages/ProjectsPage'))
export const ProjectDetailPage = lazyPage(() => import('@/pages/ProjectDetailPage'))
export const ResumePage = lazyPage(() => import('@/pages/ResumePage'))
export const RecruiterPage = lazyPage(() => import('@/pages/RecruiterPage'))
export const NotFoundPage = lazyPage(() => import('@/pages/NotFoundPage'))

/** Loads the page module that the given path will render, if it is a lazy one. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const path = stripLang(pathname).replace(/\/+$/, '') || '/'
  if (path === '/') return Promise.resolve()
  if (path === '/projects') return ProjectsPage.preload()
  if (/^\/projects\/[^/]+$/.test(path)) return ProjectDetailPage.preload()
  if (path === '/resume') return ResumePage.preload()
  if (path === '/recruiter') return RecruiterPage.preload()
  return NotFoundPage.preload()
}
