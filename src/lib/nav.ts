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
  { href: '/our-story', label: 'Our story', status: 'live' },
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

/**
 * The hint the app adds when it sends a signed-in person here to take the quiz.
 *
 * WHY A HINT AND NOT A SESSION CHECK. `app.koos-ayo.com` and `koos-ayo.com` are
 * different origins, so this site cannot read the app's session cookie, and the
 * app cannot read one set here. That is already why the claim token travels in
 * the URL. The only way this page could know you are signed in would be a
 * cross-site identity signal on a public marketing page, which is a new
 * processing activity and needs its own Article 30 entry before it exists.
 *
 * So the app, which does know, says so in the link. It changes wording only.
 * Forging it shows a different label and still lands on `/signin`, which is the
 * one place that can actually tell who you are, so there is nothing to gain.
 *
 * The app repository sets this on its outbound quiz link and names this file.
 */
export const APP_HINT_PARAM = 'from'
export const APP_HINT_VALUE = 'app'

/** The app's sign-in route, for someone who already has an account. */
export const APP_LOGIN_PROMPT = 'Already have an account?'
export const APP_LOGIN_CTA = 'Log in'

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
