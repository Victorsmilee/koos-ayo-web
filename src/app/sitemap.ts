import type { MetadataRoute } from 'next'
import { GUIDES } from '@/lib/guides'
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  LOCALES,
  localePath,
} from '@/lib/i18n'
import { PRODUCTS_HREF, indexableRoutes } from '@/lib/nav'
import { PHOTOS } from '@/lib/photos'
import { PRODUCTS } from '@/lib/products'
import { siteHref } from '@/lib/site'

/**
 * Multilingual XML sitemap.
 *
 * Emits all six language editions (/en, /es, /pt, /et, /it, /yo) for every
 * indexable marketing route, planned product page, and guide article, with
 * symmetric hreflang alternates and x-default pointing to /en.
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
  '/products': { priority: 0.85, changeFrequency: 'monthly' },
  '/how-it-works': {
    priority: 0.85,
    changeFrequency: 'monthly',
    images: [PHOTOS.pause.src, PHOTOS.family.src]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/guides': {
    priority: 0.85,
    changeFrequency: 'weekly',
  },
  '/pricing': { priority: 0.75, changeFrequency: 'monthly' },
  '/therapists': { priority: 0.7, changeFrequency: 'monthly' },
  '/safety': { priority: 0.7, changeFrequency: 'monthly' },
  '/about': {
    priority: 0.7,
    changeFrequency: 'monthly',
    images: [PHOTOS.walking.src, PHOTOS.older.src, PHOTOS.familyBreakfast.src]
      .filter(Boolean)
      .map((s) => siteHref(s)),
  },
  '/our-story': {
    priority: 0.7,
    changeFrequency: 'monthly',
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

function buildLanguageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {}
  for (const loc of LOCALES) {
    languages[LOCALE_CONFIG[loc].bcp47] = siteHref(localePath(loc, path))
  }
  languages['x-default'] = siteHref(localePath(DEFAULT_LOCALE, path))
  return languages
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticEntries: MetadataRoute.Sitemap = indexableRoutes().flatMap((href) => {
    const meta = WEIGHT[href] ?? {
      priority: 0.5,
      changeFrequency: 'monthly' as const,
    }
    const languages = buildLanguageAlternates(href)
    return LOCALES.map((loc) => ({
      url: siteHref(localePath(loc, href)),
      lastModified: now,
      ...meta,
      alternates: { languages },
    }))
  })

  const productEntries: MetadataRoute.Sitemap = PRODUCTS.flatMap((product) => {
    const path = `${PRODUCTS_HREF}/${product.slug}`
    const languages = buildLanguageAlternates(path)
    return LOCALES.map((loc) => ({
      url: siteHref(localePath(loc, path)),
      lastModified: now,
      priority: 0.8,
      changeFrequency: 'monthly' as const,
      alternates: { languages },
    }))
  })

  const guideEntries: MetadataRoute.Sitemap = GUIDES.flatMap((guide) => {
    const path = `/guides/${guide.slug}`
    const languages = buildLanguageAlternates(path)
    const img = PHOTOS[guide.photoId]?.src
    return LOCALES.map((loc) => ({
      url: siteHref(localePath(loc, path)),
      lastModified: new Date(guide.publishedDate),
      priority: 0.8,
      changeFrequency: 'monthly' as const,
      ...(img ? { images: [siteHref(img)] } : {}),
      alternates: { languages },
    }))
  })

  return [...staticEntries, ...productEntries, ...guideEntries]
}
