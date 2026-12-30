import { APP_MODE_CREATE, APP_MODE_LOGIN, APP_MODE_PARAM, APP_SIGNIN } from '@/lib/nav'
import { siteHref } from '@/lib/site'

/**
 * Core localisation registry, URL helpers, app handoff builders, and
 * pseudo-localisation utilities for the KooS public marketing site.
 *
 * Separate dimensions:
 * - Language (`Locale`) controls interface, marketing copy, quiz labels, and
 *   app handoff (`?lang=<code>`).
 * - Market / country is NEVER inferred from language (especially for safety
 *   resources and regional variations like Spanish or Portuguese).
 */

export const LOCALES = ['en', 'es', 'pt', 'et', 'it', 'yo'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

export type ReleaseTier = 'tier0' | 'tier1' | 'tier2'
export type TranslationReviewStatus =
  | 'baseline'
  | 'draft_for_native_review'
  | 'approved'

export interface LocaleConfig {
  code: Locale
  nativeName: string
  englishName: string
  shortCode: string
  bcp47: string
  ogLocale: string
  dir: 'ltr'
  releaseTier: ReleaseTier
  translationStatus: TranslationReviewStatus
}

export const LOCALE_CONFIG: Record<Locale, LocaleConfig> = {
  en: {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    shortCode: 'EN',
    bcp47: 'en-GB',
    ogLocale: 'en_GB',
    dir: 'ltr',
    releaseTier: 'tier2',
    translationStatus: 'baseline',
  },
  es: {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortCode: 'ES',
    bcp47: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
    releaseTier: 'tier1',
    translationStatus: 'draft_for_native_review',
  },
  pt: {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    shortCode: 'PT',
    bcp47: 'pt',
    ogLocale: 'pt_PT',
    dir: 'ltr',
    releaseTier: 'tier1',
    translationStatus: 'draft_for_native_review',
  },
  et: {
    code: 'et',
    nativeName: 'Eesti',
    englishName: 'Estonian',
    shortCode: 'ET',
    bcp47: 'et',
    ogLocale: 'et_EE',
    dir: 'ltr',
    releaseTier: 'tier1',
    translationStatus: 'draft_for_native_review',
  },
  it: {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortCode: 'IT',
    bcp47: 'it',
    ogLocale: 'it_IT',
    dir: 'ltr',
    releaseTier: 'tier1',
    translationStatus: 'draft_for_native_review',
  },
  yo: {
    code: 'yo',
    nativeName: 'Yorùbá',
    englishName: 'Yoruba',
    shortCode: 'YO',
    bcp47: 'yo',
    ogLocale: 'yo_NG',
    dir: 'ltr',
    releaseTier: 'tier1',
    translationStatus: 'draft_for_native_review',
  },
}

export const LOCALE_HEADER = 'x-koos-locale'
export const PSEUDO_HEADER = 'x-koos-pseudo'
export const LOCALE_COOKIE = 'koos-lang'
export const LOCALE_STORAGE_KEY = 'koos-language-preference'
export const QUIZ_DRAFT_STORAGE_KEY = 'koos-quiz-lang-draft'

/**
 * Routes that deliberately remain unprefixed (e.g., the immutable English
 * anonymous research survey and system/static endpoints).
 */
export const UNPREFIXED_ROUTES = ['/whatdoyouthink'] as const

export interface LanguagePreferenceRecord {
  preferred_language: Locale
  browser_language: string | null
  language_selection_source: 'manual' | 'suggestion' | 'url'
  language_changed_at: string
}

export function isLocale(value: string | null | undefined): value is Locale {
  if (!value) return false
  return (LOCALES as readonly string[]).includes(value.toLowerCase())
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return DEFAULT_LOCALE
  const lower = value.toLowerCase().trim()
  if (isLocale(lower)) return lower
  const primary = lower.split(/[-_]/)[0]
  if (isLocale(primary)) return primary
  return DEFAULT_LOCALE
}

/**
 * Matches a browser Accept-Language / navigator.languages list to the first
 * supported KooS locale, or null when none matches (never forces a guess).
 */
export function detectBrowserLocale(
  languages: readonly string[] | null | undefined,
): Locale | null {
  if (!languages || languages.length === 0) return null
  for (const tag of languages) {
    const primary = tag.toLowerCase().trim().split(/[-_]/)[0]
    if (isLocale(primary)) return primary
  }
  return null
}

/**
 * Splits a pathname into `{ locale, path }` where `path` is always normalized
 * to start with `/` (and `/` for the homepage).
 */
export function stripLocalePrefix(pathname: string): {
  locale: Locale | null
  path: string
} {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`
  const segments = clean.split('/')
  const first = segments[1]?.toLowerCase()
  if (isLocale(first)) {
    const rest = `/${segments.slice(2).join('/')}`.replace(/\/+$/, '') || '/'
    return { locale: first, path: rest }
  }
  const normalized = clean.replace(/\/+$/, '') || '/'
  return { locale: null, path: normalized }
}

/**
 * Prefixes an internal marketing route with `/<locale>`.
 * Leaves external URLs, mailto links, hash-only anchors, and the immutable
 * research survey (`/whatdoyouthink`) untouched.
 */
export function localePath(locale: Locale, href: string): string {
  if (
    !href ||
    href.startsWith('http://') ||
    href.startsWith('https://') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    href.startsWith('#')
  ) {
    return href
  }

  const [pathAndQuery, hash] = href.split('#')
  const [rawPath, query] = pathAndQuery.split('?')
  const { path } = stripLocalePrefix(rawPath || '/')

  if (
    UNPREFIXED_ROUTES.some(
      (route) => path === route || path.startsWith(`${route}/`),
    )
  ) {
    return href
  }

  const prefixed = path === '/' ? `/${locale}` : `/${locale}${path}`
  const withQuery = query ? `${prefixed}?${query}` : prefixed
  return hash ? `${withQuery}#${hash}` : withQuery
}

/**
 * Builds outbound links to `app.koos-ayo.com/signin` with `?lang=<code>` (and
 * optional `quiz=<uuid>`) so the app opens in sync with the marketing site.
 */
export function appSignInHref(
  locale: Locale,
  options?: { quizToken?: string | null; mode?: typeof APP_MODE_CREATE | typeof APP_MODE_LOGIN },
): string {
  const url = new URL(APP_SIGNIN)
  if (options?.mode) url.searchParams.set(APP_MODE_PARAM, options.mode)
  if (options?.quizToken) {
    url.searchParams.set('quiz', options.quizToken)
  }
  url.searchParams.set('lang', locale)
  return url.toString()
}

/**
 * Generates Next.js Metadata `alternates` (`canonical` + symmetric `hreflang`
 * links for all six locales + `x-default` pointing to English).
 */
export function localeAlternates(locale: Locale, unprefixedPath: string) {
  const { path } = stripLocalePrefix(unprefixedPath)
  const languages: Record<string, string> = {}
  for (const code of LOCALES) {
    languages[code] = siteHref(localePath(code, path))
  }
  languages['x-default'] = siteHref(localePath(DEFAULT_LOCALE, path))

  return {
    canonical: siteHref(localePath(locale, path)),
    languages,
  }
}

/**
 * Deterministic +35% pseudo-localisation stress-test helper.
 *
 * Expands UI strings by ~35% with accented markers while preserving `{tokens}`
 * and the brand spelling `KooS`, allowing layout tests to catch wrapping,
 * clipping, and horizontal overflow before native copy grows.
 */
export function pseudoLocalize(input: string): string {
  if (!input.trim()) return input
  const extraLen = Math.max(4, Math.ceil(input.length * 0.35))
  const padUnit = 'áéíóú ẹọṣ '
  let pad = ''
  while (pad.length < extraLen) {
    pad += padUnit
  }
  return `[${input} ${pad.slice(0, extraLen).trimEnd()}]`
}

/**
 * Applies optional pseudo-localisation to a string when stress-testing layout.
 */
export function maybePseudo(text: string, pseudo: boolean): string {
  return pseudo ? pseudoLocalize(text) : text
}

/**
 * Persists the user's explicit language preference in both localStorage and a
 * strictly-functional `koos-lang` cookie so bare-domain returns honour choice.
 */
export function saveLanguagePreference(
  locale: Locale,
  source: LanguagePreferenceRecord['language_selection_source'],
): LanguagePreferenceRecord {
  const browserLanguage =
    typeof navigator !== 'undefined'
      ? (navigator.languages?.[0] ?? navigator.language ?? null)
      : null

  const record: LanguagePreferenceRecord = {
    preferred_language: locale,
    browser_language: browserLanguage,
    language_selection_source: source,
    language_changed_at: new Date().toISOString(),
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, JSON.stringify(record))
    } catch {
      // Private browsing / restricted storage: cookie fallback still applies.
    }
    try {
      const secure = window.location.protocol === 'https:' ? '; Secure' : ''
      document.cookie = `${LOCALE_COOKIE}=${locale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
    } catch {
      // Ignore cookie write restrictions in sandboxed environments.
    }
  }

  return record
}

export function readLanguagePreference(): LanguagePreferenceRecord | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<LanguagePreferenceRecord>
    if (!isLocale(parsed.preferred_language)) return null
    return {
      preferred_language: parsed.preferred_language,
      browser_language:
        typeof parsed.browser_language === 'string'
          ? parsed.browser_language
          : null,
      language_selection_source:
        parsed.language_selection_source === 'manual' ||
        parsed.language_selection_source === 'suggestion' ||
        parsed.language_selection_source === 'url'
          ? parsed.language_selection_source
          : 'manual',
      language_changed_at:
        typeof parsed.language_changed_at === 'string'
          ? parsed.language_changed_at
          : new Date().toISOString(),
    }
  } catch {
    return null
  }
}
