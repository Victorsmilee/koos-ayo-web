import { UNPREFIXED_ROUTES, stripLocalePrefix } from '@/lib/i18n'

/**
 * Whether a page may load analytics. False for the research survey, under ANY
 * locale prefix.
 *
 * The check used to be `pathname.startsWith('/whatdoyouthink')`, and the
 * middleware rewrote `/en/whatdoyouthink` to the survey instead of refusing
 * it, so the survey was served at six prefixed URLs that loaded the Vercel
 * Insights script and set the experiment cookie (23 Dec 2026 audit, reproduced
 * live). The middleware now 308s those URLs to the bare path; this strips the
 * prefix as well, so the rule holds even if a prefixed URL ever renders again.
 *
 * Pure, and outside the `'use client'` component, so it can be tested in Node.
 */
export function analyticsAllowed(pathname: string | null | undefined): boolean {
  if (!pathname) return true
  const { path } = stripLocalePrefix(pathname)
  return !UNPREFIXED_ROUTES.some(
    (route) => path === route || path.startsWith(`${route}/`),
  )
}
