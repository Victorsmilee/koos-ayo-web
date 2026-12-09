import type { MetadataRoute } from 'next'
import { indexableRoutes } from '@/lib/nav'

/**
 * The sitemap, derived rather than written.
 *
 * A hand written sitemap is a list of pages that were true once. This one is
 * built from the same navigation the header and the footer read, minus the
 * routes that ask not to be indexed, so a new page appears in it the moment
 * it goes live and a retired page leaves it the moment it does not.
 *
 * The survey and the privacy notice are excluded. Listing a page in the
 * sitemap while that page sends noindex is a contradiction crawlers report as
 * an error, and `tests/seo.test.ts` checks the exclusion list against what
 * the pages actually send.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koos-ayo.com'

/** How often each page is worth re-crawling, and how much it matters. */
const WEIGHT: Record<string, { priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }> = {
  '/': { priority: 1, changeFrequency: 'weekly' },
  '/your-pattern': { priority: 0.9, changeFrequency: 'monthly' },
  '/how-it-works': { priority: 0.8, changeFrequency: 'monthly' },
  '/about': { priority: 0.6, changeFrequency: 'monthly' },
  '/research': { priority: 0.6, changeFrequency: 'monthly' },
  '/results': { priority: 0.5, changeFrequency: 'weekly' },
  '/terms': { priority: 0.2, changeFrequency: 'yearly' },
  '/contact': { priority: 0.4, changeFrequency: 'yearly' },
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return indexableRoutes().map((href) => ({
    url: new URL(href, siteUrl).toString(),
    lastModified: now,
    ...(WEIGHT[href] ?? { priority: 0.5, changeFrequency: 'monthly' as const }),
  }))
}
