/**
 * The site's navigation, defined once.
 *
 * The header, the mobile menu, the footer and the sitemap all read this, so a
 * new page cannot appear in one and be missing from another. That is not
 * hypothetical: `/results` already existed, was linked from the footer, and
 * was absent from every list of routes anyone wrote down.
 */
export type NavItem = { href: string; label: string; description?: string }

export const PRIMARY_NAV: readonly NavItem[] = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/your-pattern', label: 'Your pattern' },
  { href: '/about', label: 'About KooS' },
  { href: '/research', label: 'Research' },
]

/** Secondary links. In the footer and the sitemap, not the header. */
export const FOOTER_NAV: readonly NavItem[] = [
  { href: '/results', label: 'Research results' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
]

/** Where every "start the quiz" button goes. One constant, many buttons. */
export const QUIZ_HREF = '/your-pattern'
export const QUIZ_CTA = 'Discover your pattern'

/** The app. A different origin, so always an <a>, never next/link. */
export const APP_SIGNIN = 'https://app.koos-ayo.com/signin'

export const CONTACT_EMAIL = 'hello@koos-ayo.com'
