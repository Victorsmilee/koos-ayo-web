/**
 * The site's navigation, defined once.
 *
 * The header, the mobile menu, the footer and the sitemap all read this, so a
 * new page cannot appear in one and be missing from another. That is not
 * hypothetical: `/results` already existed, was linked from the footer, and
 * was absent from every list of routes anyone wrote down.
 */
export type NavItem = {
  href: string
  label: string
  description?: string
  /**
   * Whether the route exists yet.
   *
   * The site is being rebuilt in several pull requests and the navigation
   * landed before the pages it points at. A menu item whose page returns 404
   * is worse than a missing menu item: it looks like the site is broken
   * rather than unfinished, and nothing in the build catches it, because a
   * string in a list is valid whether or not a route answers it.
   *
   * So `planned` entries are kept here, in the order they will appear, and
   * are not rendered. `live()` is what the header, the footer and the sitemap
   * read. Shipping a page is then one word, and `tests/nav.test.ts` fails the
   * build if a live entry has no route.
   */
  status?: 'live' | 'planned'
}

export const PRIMARY_NAV: readonly NavItem[] = [
  { href: '/', label: 'Home', status: 'live' },
  { href: '/how-it-works', label: 'How it works', status: 'live' },
  { href: '/your-pattern', label: 'Your pattern', status: 'live' },
  { href: '/about', label: 'About KooS', status: 'live' },
  { href: '/research', label: 'Research', status: 'live' },
]

/** Secondary links. In the footer and the sitemap, not the header. */
export const FOOTER_NAV: readonly NavItem[] = [
  { href: '/results', label: 'Research results', status: 'live' },
  { href: '/privacy', label: 'Privacy', status: 'live' },
  { href: '/terms', label: 'Terms', status: 'live' },
  { href: '/contact', label: 'Contact', status: 'live' },
]

/** The entries that have a page behind them today. */
export function live(items: readonly NavItem[]): readonly NavItem[] {
  return items.filter((i) => i.status !== 'planned')
}

/** Where every "start the quiz" button goes. One constant, many buttons. */
export const QUIZ_HREF = '/your-pattern'
export const QUIZ_CTA = 'Discover your pattern'

/** The app. A different origin, so always an <a>, never next/link. */
export const APP_SIGNIN = 'https://app.koos-ayo.com/signin'

export const CONTACT_EMAIL = 'hello@koos-ayo.com'

/**
 * Routes that tell search engines to stay away.
 *
 * Two of them, for two different reasons. `/whatdoyouthink` is a research
 * instrument: a stray search result would change who answers it, which is a
 * sampling problem rather than a traffic one. `/privacy` is noindex because
 * the notice it carries is for people who are already here.
 *
 * The sitemap reads this list so it cannot advertise a page that asks not to
 * be indexed, which is the contradiction a crawler reports as an error. A
 * test checks the list against the actual `robots` directive in each page, so
 * the two cannot drift.
 */
export const NOINDEX_ROUTES: readonly string[] = ['/privacy', '/whatdoyouthink']

/** Everything that should be in the sitemap: live, listed, and indexable. */
export function indexableRoutes(): string[] {
  return [...live(PRIMARY_NAV), ...live(FOOTER_NAV)]
    .map((i) => i.href)
    .filter((href) => !NOINDEX_ROUTES.includes(href))
}
