'use client'

import { createContext, useContext, useEffect, useMemo } from 'react'
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  LOCALES,
  localePath,
  saveLanguagePreference,
  stripLocalePrefix,
  type Locale,
} from '@/lib/i18n'
import { languageSelected } from '@/lib/events'

type LocaleContextValue = {
  locale: Locale
  pseudo: boolean
  /**
   * Switches to a new language by persisting preference and navigating to the
   * corresponding prefixed URL so SSR <html lang>, metadata, and copy update
   * atomically.
   */
  switchLocale: (
    next: Locale,
    options?: {
      source?: 'header' | 'mobile' | 'banner' | 'quiz' | 'footer'
      onBeforeNavigate?: () => void
    },
  ) => void
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  pseudo: false,
  switchLocale: () => {},
})

export function LocaleProvider({
  locale,
  pseudo = false,
  children,
}: {
  locale: Locale
  pseudo?: boolean
  children: React.ReactNode
}) {
  useEffect(() => {
    document.documentElement.lang = LOCALE_CONFIG[locale].bcp47
  }, [locale])

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      pseudo,
      switchLocale: (next, options) => {
        if (!LOCALES.includes(next)) return
        saveLanguagePreference(
          next,
          options?.source === 'banner' ? 'suggestion' : 'manual',
        )
        languageSelected(next, options?.source ?? 'header')
        options?.onBeforeNavigate?.()

        const currentPath = window.location.pathname || '/'
        const { path: rest } = stripLocalePrefix(currentPath)
        const targetPath = localePath(next, rest)
        const search = window.location.search || ''
        const hash = window.location.hash || ''
        window.location.assign(`${targetPath}${search}${hash}`)
      },
    }),
    [locale, pseudo],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale(): LocaleContextValue {
  return useContext(LocaleContext)
}
