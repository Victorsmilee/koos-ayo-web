/**
 * Canonical origin and URL helpers, defined once for metadata, sitemaps,
 * robots.txt, and Schema.org JSON-LD.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koos-ayo.com'
).replace(/\/+$/, '')

export const SITE_NAME = 'KooS'
export const SITE_BRAND_FULL = 'KOOS-AYO'

export function siteHref(path = '/'): string {
  return new URL(path, `${SITE_URL}/`).toString()
}

/**
 * Search and AI answer-engine crawlers explicitly welcomed on indexable pages,
 * while strictly respecting NOINDEX_ROUTES on the research instrument and notice.
 */
export const AI_SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'Applebot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot-Extended',
] as const
