import type { MetadataRoute } from 'next'
import { NOINDEX_ROUTES } from '@/lib/nav'

/**
 * robots.txt.
 *
 * The disallow list is the same constant the sitemap excludes, so the two can
 * never disagree about which pages are private to search engines.
 *
 * Disallow and noindex do different jobs and both are here on purpose.
 * Disallow asks a crawler not to fetch the page; the noindex header on the
 * page itself asks it not to list a page it found some other way, such as a
 * link somebody shared. The survey needs both: a search result pointing at a
 * research instrument changes who answers it.
 */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koos-ayo.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [...NOINDEX_ROUTES],
    },
    sitemap: new URL('/sitemap.xml', siteUrl).toString(),
    host: siteUrl,
  }
}
