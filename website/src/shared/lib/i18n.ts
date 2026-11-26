import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { env } from '@/app/config'
import arAuth from '@/locales/ar/auth.json'
import arCommon from '@/locales/ar/common.json'
import enAuth from '@/locales/en/auth.json'
import enCommon from '@/locales/en/common.json'

export const SUPPORTED_LANGUAGES = ['ar', 'en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

const RTL_LANGUAGES = new Set<SupportedLanguage>(['ar'])

export const resources = {
  ar: {
    common: arCommon,
    auth: arAuth,
  },
  en: {
    common: enCommon,
    auth: enAuth,
  },
} as const

export function getLanguageDirection(language: string): 'rtl' | 'ltr' {
  return RTL_LANGUAGES.has(language as SupportedLanguage) ? 'rtl' : 'ltr'
}

export function applyDocumentLanguage(language: string): void {
  document.documentElement.lang = language
  document.documentElement.dir = getLanguageDirection(language)
}

void i18n.use(initReactI18next).init({
  resources,
  lng: env.VITE_DEFAULT_LOCALE,
  fallbackLng: 'ar',
  supportedLngs: [...SUPPORTED_LANGUAGES],
  defaultNS: 'common',
  ns: ['common', 'auth'],
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
})

applyDocumentLanguage(i18n.language)

i18n.on('languageChanged', applyDocumentLanguage)

export { i18n }
