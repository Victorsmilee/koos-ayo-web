import type { MetadataRoute } from 'next'
import { SITE_NAME } from '@/lib/site'

/**
 * Web App Manifest for search engines, mobile browsers, and bookmark cards.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: learn how your relationship works`,
    short_name: SITE_NAME,
    description:
      'A private relationship coach in development for the moment an argument starts. Take the short pattern quiz with no account needed.',
    start_url: '/',
    display: 'browser',
    background_color: '#faf6f2',
    theme_color: '#6b4ea8',
    lang: 'en',
    categories: ['lifestyle', 'wellness', 'education'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  }
}
