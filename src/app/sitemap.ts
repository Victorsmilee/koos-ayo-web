import type { MetadataRoute } from 'next'
import { indexableRoutes } from '@/lib/nav'
import { PHOTOS } from '@/lib/photos'
import { siteHref } from '@/lib/site'

/**
 * The sitemap, derived from navigation rather than typed by hand, enriched
 * with editorial photograph URLs so image search indexes every visual asset.
 */

const WEIGHT: Record<
  string,
  { priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly'; images?: string[] }
> = {
  '/': {
    priority: 1,
    changeFrequency: 'weekly',
    images: [
      PHOTOS.heroCouple.src,
      PHOTOS.listening.src,
      PHOTOS.familyToddler.src,
      PHOTOS.older.src,
    ]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/your-pattern': { priority: 0.9, changeFrequency: 'monthly' },
  '/how-it-works': {
    priority: 0.8,
    changeFrequency: 'monthly',
    images: [PHOTOS.pause.src, PHOTOS.family.src]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/about': {
    priority: 0.7,
    changeFrequency: 'monthly',
    images: [PHOTOS.walking.src, PHOTOS.older.src, PHOTOS.familyBreakfast.src]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/research': {
    priority: 0.7,
    changeFrequency: 'monthly',
    images: [PHOTOS.reflection.src, PHOTOS.reconnection.src]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/results': { priority: 0.6, changeFrequency: 'weekly' },
  '/contact': { priority: 0.4, changeFrequency: 'yearly' },
  '/terms': { priority: 0.2, changeFrequency: 'yearly' },
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return indexableRoutes().map((href) => ({
    url: siteHref(href),
    lastModified: now,
    ...(WEIGHT[href] ?? { priority: 0.5, changeFrequency: 'monthly' as const }),
  }))
}
