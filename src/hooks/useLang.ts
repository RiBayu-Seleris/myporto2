import { useLocation } from 'react-router'
import { langFromPath, stripLang, withLang } from '@/lib/content'

export function useLang() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  return { lang, to: (path: string) => withLang(path, lang), basePath: stripLang(pathname) }
}
