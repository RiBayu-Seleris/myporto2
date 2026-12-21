import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import id from '@/locales/id/common.json'
import en from '@/locales/en/common.json'
import type { Lang } from '@/data/types'

export const LANGS: Lang[] = ['id', 'en']
export const DEFAULT_LANG: Lang = 'id'

if (!i18n.isInitialized) {
  void i18n.use(initReactI18next).init({
    resources: { id: { common: id }, en: { common: en } },
    lng: DEFAULT_LANG,
    fallbackLng: DEFAULT_LANG,
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    initAsync: false,
    react: { useSuspense: false },
  })
}

export default i18n
