import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getMeta } from '@/lib/seo'

/** Keeps title, description and <html lang> right after client-side navigation. */
export function useDocumentMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = getMeta(pathname)
    document.title = meta.title
    document.documentElement.lang = meta.lang
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
  }, [pathname])
}
