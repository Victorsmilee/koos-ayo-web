'use client'

import { useEffect, useState } from 'react'
import {
  LOCALE_CONFIG,
  LOCALES,
  detectBrowserLocale,
  readLanguagePreference,
  saveLanguagePreference,
  type Locale,
} from '@/lib/i18n'
import { getUiDictionary } from '@/lib/locales/ui'
import { useLocale } from './locale-provider'

const DISMISSED_KEY = 'koos-lang-banner-dismissed'

/**
 * Calm, non-sticky browser language suggestion banner.
 *
 * Rules:
 * - Never forces an automatic redirect.
 * - Never renders if the user has already saved a manual language preference.
 * - Only shows when navigator.languages maps to a supported locale different
 *   from the current page locale.
 * - Prompts in the detected language so the visitor immediately understands it.
 */
export default function LanguageSuggestionBanner() {
  const { locale, pseudo, switchLocale } = useLocale()
  const [suggested, setSuggested] = useState<Locale | null>(null)
  const [choosing, setChoosing] = useState(false)

  useEffect(() => {
    try {
      if (readLanguagePreference()) return
      if (window.sessionStorage.getItem(DISMISSED_KEY) === '1') return
      const langs =
        navigator.languages && navigator.languages.length > 0
          ? navigator.languages
          : navigator.language
            ? [navigator.language]
            : []
      const detected = detectBrowserLocale(langs)
      if (detected && detected !== locale) {
        setSuggested(detected)
      }
    } catch {
      // Never block rendering when storage/navigator access is restricted.
    }
  }, [locale])

  if (!suggested) return null

  const langCopy = getUiDictionary(suggested, pseudo).language
  const currentName = LOCALE_CONFIG[locale].nativeName
  const suggestedName = LOCALE_CONFIG[suggested].nativeName

  function keepCurrent() {
    saveLanguagePreference(locale, 'manual')
    try {
      window.sessionStorage.setItem(DISMISSED_KEY, '1')
    } catch {
      // Ignore
    }
    setSuggested(null)
  }

  return (
    <aside
      aria-label={langCopy.selectorLabel}
      data-testid="language-suggestion-banner"
      lang={LOCALE_CONFIG[suggested].bcp47}
      className="border-b border-line bg-accent-soft px-4 py-3 text-ink sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex max-w-content flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-snug text-ink">
          {langCopy.suggestionPrompt.replace('{language}', suggestedName)}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => switchLocale(suggested, { source: 'banner' })}
            className="min-h-[38px] rounded-koos bg-accent px-3.5 text-xs font-semibold text-on-accent transition-colors hover:bg-accent-hover"
          >
            {langCopy.suggestionContinue.replace('{language}', suggestedName)}
          </button>

          <button
            type="button"
            onClick={keepCurrent}
            className="min-h-[38px] rounded-koos border border-control-line bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {langCopy.suggestionKeepCurrent.replace('{language}', currentName)}
          </button>

          <button
            type="button"
            aria-expanded={choosing}
            onClick={() => setChoosing((v) => !v)}
            className="min-h-[38px] px-2 text-xs font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
          >
            {langCopy.suggestionChooseOther}
          </button>
        </div>
      </div>

      {choosing && (
        <div className="mx-auto mt-3 flex max-w-content flex-wrap gap-2 border-t border-line pt-3">
          {LOCALES.map((code) => (
            <button
              key={code}
              type="button"
              lang={LOCALE_CONFIG[code].bcp47}
              onClick={() => {
                if (code === locale) {
                  keepCurrent()
                } else {
                  switchLocale(code, { source: 'banner' })
                }
              }}
              className={[
                'min-h-[36px] rounded-koos border px-3 text-xs font-semibold transition-colors',
                code === locale
                  ? 'border-accent bg-surface text-accent'
                  : 'border-line bg-surface text-ink hover:border-accent hover:text-accent',
              ].join(' ')}
            >
              {LOCALE_CONFIG[code].nativeName}
            </button>
          ))}
        </div>
      )}
    </aside>
  )
}
