import type { MetadataRoute } from 'next'
import { NOINDEX_ROUTES } from '@/lib/nav'
import { AI_SEARCH_BOTS, SITE_URL, siteHref } from '@/lib/site'

/**
 * robots.txt.
 *
 * Explicitly welcomes both traditional search crawlers and AI search/answer
 * engines across every public page while strictly disallowing NOINDEX_ROUTES
 * (the research survey instrument and privacy notice) for every user agent.
 *
 * Disallow and noindex serve separate roles: disallow prevents fetching, while
 * the page-level meta robots and HTTP X-Robots-Tag header prevent indexing even
 * if a private link is discovered externally.
 */
export default function robots(): MetadataRoute.Robots {
  const disallow = [...NOINDEX_ROUTES]

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow,
      },
      ...AI_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow,
      })),
    ],
    sitemap: siteHref('/sitemap.xml'),
    host: SITE_URL,
  }
}
