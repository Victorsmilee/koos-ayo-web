'use client'

import { usePathname } from 'next/navigation'
import { analyticsAllowed } from '@/lib/analytics-scope'
import { signInCtaClicked } from '@/lib/events'
import { appSignInHref, stripLocalePrefix } from '@/lib/i18n'
import { getUiDictionary } from '@/lib/locales/ui'
import { APP_MODE_CREATE, APP_MODE_LOGIN, QUIZ_HREF } from '@/lib/nav'
import { useLocale } from './locale-provider'

/**
 * "Log in" and "Create an account", the two doors into the app.
 *
 * One component for the header, the menu and the footer, so the three cannot
 * offer different words or land on different cards (30 Dec 2026). The app is a
 * different origin, so these are `<a>` and never `next/link`.
 *
 * The survey renders nothing here. Its page asks for one thing, and an account
 * link beside anonymous answers suggests the two are connected.
 *
 * Nor does the pattern check. Its result has the same two links, carrying the
 * token that saves the pattern; these do not know it, so whoever used one
 * would arrive in the app without the result they just read.
 */
export default function AccountLinks({
  from,
  className,
  linkClassName,
  createClassName,
}: {
  from: 'header' | 'footer'
  className?: string
  linkClassName: string
  createClassName?: string
}) {
  const { locale, pseudo } = useLocale()
  const ui = getUiDictionary(locale, pseudo)
  // The same test that keeps analytics off the survey, localised copies too.
  const pathname = usePathname()
  if (!analyticsAllowed(pathname)) return null
  if (stripLocalePrefix(pathname || '/').path === QUIZ_HREF) return null
  return (
    <div className={className} data-testid={`account-links-${from}`}>
      <a
        href={appSignInHref(locale, { mode: APP_MODE_LOGIN })}
        onClick={() => signInCtaClicked(from)}
        className={linkClassName}
      >
        {ui.nav.logIn}
      </a>
      <a
        href={appSignInHref(locale, { mode: APP_MODE_CREATE })}
        onClick={() => signInCtaClicked(from)}
        className={createClassName ?? linkClassName}
      >
        {ui.nav.createAccount}
      </a>
    </div>
  )
}
