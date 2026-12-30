import { PRODUCTS } from './products'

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

export type HeaderNavEntry =
  | {
      kind: 'link'
      item: NavItem
    }
  | {
      kind: 'group'
      id: 'products' | 'about' | 'more'
      label: string
      overviewHref?: string
      overviewLabel?: string
      items: readonly NavItem[]
    }

/** Named route constants for key public hubs and trust pages. */
export const QUIZ_HREF = '/your-pattern'
export const QUIZ_CTA = 'Discover your pattern'
export const PRODUCTS_HREF = '/products'
export const GUIDES_HREF = '/guides'
export const PRICING_HREF = '/pricing'
export const SAFETY_HREF = '/safety'
export const THERAPISTS_HREF = '/therapists'

/** Primary flat list mirrored in the footer and sitemap. */
export const PRIMARY_NAV: readonly NavItem[] = [
  { href: '/', label: 'Home', status: 'live' },
  { href: PRODUCTS_HREF, label: 'Products', status: 'live' },
  { href: '/how-it-works', label: 'How it works', status: 'live' },
  { href: GUIDES_HREF, label: 'Guides', status: 'live' },
  { href: '/about', label: 'About KooS', status: 'live' },
  { href: '/our-story', label: 'Our story', status: 'live' },
  { href: '/research', label: 'Research', status: 'live' },
]

/** Secondary links. In the footer, header dropdowns, and sitemap. */
export const FOOTER_NAV: readonly NavItem[] = [
  { href: QUIZ_HREF, label: 'Your pattern', status: 'live' },
  { href: PRICING_HREF, label: 'Pricing', status: 'live' },
  { href: THERAPISTS_HREF, label: 'Therapists', status: 'live' },
  { href: SAFETY_HREF, label: 'Safety and support', status: 'live' },
  { href: '/results', label: 'Research results', status: 'live' },
  { href: '/privacy', label: 'Privacy', status: 'live' },
  { href: '/terms', label: 'Terms', status: 'live' },
  { href: '/contact', label: 'Contact', status: 'live' },
]

/**
 * Structured desktop and mobile header navigation.
 *
 * Every dropdown child is rendered as a standard server-rendered <a href> in
 * SiteHeader so search and AI crawlers index every destination without needing
 * to execute clicks.
 */
export const HEADER_NAV: readonly HeaderNavEntry[] = [
  {
    kind: 'link',
    item: { href: '/', label: 'Home', status: 'live' },
  },
  {
    kind: 'group',
    id: 'products',
    label: 'Products',
    overviewHref: PRODUCTS_HREF,
    overviewLabel: 'See all planned experiences',
    items: PRODUCTS.map((product) => ({
      href: `${PRODUCTS_HREF}/${product.slug}`,
      label: product.name,
      description: product.shortDescription,
      status: 'live' as const,
    })),
  },
  {
    kind: 'link',
    item: { href: '/how-it-works', label: 'How it works', status: 'live' },
  },
  {
    kind: 'link',
    item: { href: GUIDES_HREF, label: 'Guides', status: 'live' },
  },
  {
    kind: 'group',
    id: 'about',
    label: 'About',
    items: [
      {
        href: '/about',
        label: 'About KooS',
        description: 'Principles, privacy, and who builds KooS.',
        status: 'live',
      },
      {
        href: '/our-story',
        label: 'Our story',
        description: 'Why KooS started and how it is built.',
        status: 'live',
      },
      {
        href: '/contact',
        label: 'Contact',
        description: 'Direct email and registered EU details.',
        status: 'live',
      },
    ],
  },
  {
    kind: 'group',
    id: 'more',
    label: 'More',
    items: [
      {
        href: '/research',
        label: 'Research',
        description: 'The anonymous AYO Relationship Study.',
        status: 'live',
      },
      {
        href: '/results',
        label: 'Research results',
        description: 'Published aggregate study findings.',
        status: 'live',
      },
      {
        href: PRICING_HREF,
        label: 'Pricing',
        description: 'Free during early access, no card required.',
        status: 'live',
      },
      {
        href: THERAPISTS_HREF,
        label: 'Therapists',
        description: 'Coming soon: Certified Therapist Directory.',
        status: 'live',
      },
      {
        href: SAFETY_HREF,
        label: 'Safety and support',
        description: 'Immediate, free international helplines.',
        status: 'live',
      },
    ],
  },
]

/** The entries that have a page behind them today. */
export function live(items: readonly NavItem[]): readonly NavItem[] {
  return items.filter((i) => i.status !== 'planned')
}

/** Every live link reachable from the header (direct links, overview links, and dropdown children). */
export function headerLinks(): readonly NavItem[] {
  const out: NavItem[] = []
  for (const entry of HEADER_NAV) {
    if (entry.kind === 'link') {
      if (entry.item.status !== 'planned') out.push(entry.item)
    } else {
      if (entry.overviewHref) {
        out.push({
          href: entry.overviewHref,
          label: entry.overviewLabel ?? entry.label,
          status: 'live',
        })
      }
      out.push(...live(entry.items))
    }
  }
  return out
}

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

/**
 * Which door the app's sign-in card opens on (Product Owner, 30 Dec 2026):
 * someone new must meet "Create your account" first, because that is where
 * the terms are accepted and a plan is tied to them. The app reads these in
 * `apps/app/src/lib/signin-mode.ts` in the private repository.
 */
export const APP_MODE_PARAM = 'mode'
export const APP_MODE_CREATE = 'create'
export const APP_MODE_LOGIN = 'login'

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
