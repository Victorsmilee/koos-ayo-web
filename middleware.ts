import { NextResponse, type NextRequest } from 'next/server'
import { RETIRED_EXPERIMENT_COOKIE } from '@/lib/experiments'
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  PSEUDO_HEADER,
  UNPREFIXED_ROUTES,
  isLocale,
  stripLocalePrefix,
} from '@/lib/i18n'

/**
 * Combined Next.js middleware, at the project root.
 *
 * THERE IS EXACTLY ONE OF THESE. Next.js runs `middleware.ts` at the root OR
 * `src/middleware.ts`, never both, and with two files one is silently ignored
 * with no error anywhere. The 13 Dec 2026 import arrived with locale handling
 * in a new `src/middleware.ts` while the survey exclusion and the experiment
 * cookie stayed here; the two are merged into this file instead, and
 * `tests/experiments.test.ts` fails the build if the other one reappears.
 *
 * It does two jobs:
 *
 * 1. Multilingual prefixed routing (`/en`, `/es`, `/pt`, `/et`, `/it`, `/yo`)
 *    - Prefixed routes (`/<lang>` and `/<lang>/...`) are rewritten internally
 *      to their canonical App Router page while forwarding `x-koos-locale` so
 *      the root layout sets `<html lang="...">` and every page renders in that
 *      language with symmetric `hreflang` and canonical URLs.
 *    - Legacy unprefixed public URLs (`/`, `/your-pattern`, `/safety`, etc.)
 *      redirect to the visitor's explicit `koos-lang` cookie if set, or `/en`
 *      by default, never forcing a browser-language redirect, while preserving
 *      query parameters (`?from=app`, `?v=a`, `?pseudo=1`).
 *    - `/safty` and `/<lang>/safty` permanently redirect (`308`) to
 *      `/<lang>/safety`.
 *    - System files, static assets, and the immutable research survey
 *      (`/whatdoyouthink`) bypass locale prefixing cleanly.
 *
 * 2. No split-test cookie. Until 24 Dec 2026 this file assigned a variant
 *    and wrote it to `koos-exp`; the Product Owner decided the experiment runs
 *    without storing anything on the visitor's device, so the home page draws
 *    a variant per view and the quiz link carries it (src/lib/experiments.ts).
 */

const BYPASS_EXACT = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/llms.txt',
  '/llms-full.txt',
  '/manifest.webmanifest',
  '/opengraph-image',
  '/twitter-image',
  '/icon.svg',
  '/apple-icon.png',
  '/favicon.ico',
])

const BYPASS_PREFIXES = ['/_next/', '/photos/', '/assets/', '/api/']

function shouldBypass(pathname: string): boolean {
  if (BYPASS_EXACT.has(pathname)) return true
  if (BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return true
  if (
    UNPREFIXED_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    )
  ) {
    return true
  }
  if (/\.[a-zA-Z0-9]{2,6}$/.test(pathname)) return true
  return false
}


export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  if (shouldBypass(pathname)) {
    return NextResponse.next()
  }

  const { locale, path } = stripLocalePrefix(pathname)

  // The survey has no localised URL. '/en/whatdoyouthink' used to be
  // rewritten to it, which served the instrument with analytics and the
  // experiment cookie. It now goes to the bare path, and nothing is attached.
  if (
    locale &&
    UNPREFIXED_ROUTES.some((route) => path === route || path.startsWith(`${route}/`))
  ) {
    const url = request.nextUrl.clone()
    url.pathname = path
    return NextResponse.redirect(url, 308)
  }

  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value
  const preferredLocale = isLocale(cookieLocale) ? cookieLocale : DEFAULT_LOCALE

  // Permanent 308 typo redirect for both `/safty` and `/<lang>/safty`.
  if (path === '/safty') {
    const targetLocale = locale ?? preferredLocale
    const url = request.nextUrl.clone()
    url.pathname = `/${targetLocale}/safety`
    return NextResponse.redirect(url, 308)
  }

  // Prefixed locale URL -> rewrite internally to the underlying page while
  // forwarding the active locale (and optional pseudo-localisation flag).
  if (locale) {
    const requestHeaders = new Headers(request.headers)
    requestHeaders.set(LOCALE_HEADER, locale)
    if (request.nextUrl.searchParams.get('pseudo') === '1') {
      requestHeaders.set(PSEUDO_HEADER, '1')
    }

    const rewriteUrl = request.nextUrl.clone()
    rewriteUrl.pathname = path
    const response = NextResponse.rewrite(rewriteUrl, {
      request: { headers: requestHeaders },
    })
    return expireRetiredCookie(request, response)
  }

  // Unprefixed public route -> redirect cleanly to the saved preference or `/en`
  // while preserving query parameters (e.g. `?from=app`, `?v=a`, `?pseudo=1`).
  const target = request.nextUrl.clone()
  target.pathname = path === '/' ? `/${preferredLocale}` : `/${preferredLocale}${path}`
  target.search = search
  return expireRetiredCookie(request, NextResponse.redirect(target, 307))
}

/**
 * Removes the retired split-test cookie from a browser that still holds one.
 * The notice promises this (24 Dec 2026): stopping setting it is not enough
 * while six-month copies remain. Only touches a request that carries it.
 */
function expireRetiredCookie(request: NextRequest, response: NextResponse): NextResponse {
  if (request.cookies.has(RETIRED_EXPERIMENT_COOKIE)) {
    response.cookies.set(RETIRED_EXPERIMENT_COOKIE, '', { path: '/', maxAge: 0 })
  }
  return response
}

export const config = {
  /*
   * Marketing pages only.
   *
   * The survey and its API are excluded by name. /whatdoyouthink is a
   * research instrument: assigning a visitor to a variant there, even one
   * that changes nothing, puts an experiment cookie on a route whose whole
   * promise is that it carries one strictly necessary cookie and nothing
   * else. Static assets are excluded because they are not visitors.
   */
  matcher: [
    '/((?!whatdoyouthink|api|_next/static|_next/image|photos/|assets/|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)',
  ],
}
