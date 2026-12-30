'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AccountLinks from '@/components/account-links'
import Wordmark from '@/components/wordmark'
import { LOCALE_CONFIG, LOCALES, localePath, stripLocalePrefix } from '@/lib/i18n'
import { getUiDictionary, type UiDictionary } from '@/lib/locales/ui'
import {
  CONTACT_EMAIL,
  FOOTER_NAV,
  PRIMARY_NAV,
  SAFETY_HREF,
  live,
} from '@/lib/nav'
import { COPYRIGHT_HOLDER, OPERATOR_LINE } from '@/lib/operator'
import { useLocale } from './locale-provider'

function footerLabel(href: string, fallback: string, nav: UiDictionary['nav']): string {
  switch (href) {
    case '/products':
      return nav.products
    case '/how-it-works':
      return nav.howItWorks
    case '/guides':
      return nav.guides
    case '/about':
      return nav.aboutKoos
    case '/our-story':
      return nav.ourStory
    case '/research':
      return nav.research
    case '/results':
      return nav.researchResults
    case '/pricing':
      return nav.pricing
    case '/therapists':
      return nav.therapists
    case '/safety':
      return nav.safety
    case '/contact':
      return nav.contact
    case '/privacy':
      return nav.privacy
    case '/terms':
      return nav.terms
    default:
      return fallback
  }
}

/**
 * The site footer, on every public page.
 *
 * The link lists come from `lib/nav.ts` and the company constants come from
 * `lib/operator.ts` so header, footer, sitemap, and privacy notice never drift.
 */
export default function SiteFooter() {
  const { locale, pseudo, switchLocale } = useLocale()
  const ui = getUiDictionary(locale, pseudo)
  const pathname = usePathname() || '/'
  const { path: rest } = stripLocalePrefix(pathname)

  return (
    <footer className="border-t border-line bg-surface px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-[-0.02em] text-ink">
              {ui.footer.tagline}
            </p>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-muted">
              {ui.footer.summary}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={ui.language.selectorLabel}>
              {LOCALES.map((code) => {
                const info = LOCALE_CONFIG[code]
                const active = code === locale
                return (
                  <a
                    key={code}
                    href={localePath(code, rest)}
                    hrefLang={info.bcp47}
                    lang={info.bcp47}
                    aria-current={active ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      if (!active) switchLocale(code, { source: 'footer' })
                    }}
                    className={[
                      'text-xs no-underline transition-colors',
                      active
                        ? 'font-semibold text-accent'
                        : 'text-muted hover:text-ink hover:underline hover:underline-offset-4',
                    ].join(' ')}
                  >
                    {info.nativeName}
                  </a>
                )
              })}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              {ui.footer.exploreHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {live(PRIMARY_NAV)
                .filter((i) => i.href !== '/')
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      className="text-sm text-muted no-underline transition-colors duration-150 hover:text-accent hover:underline hover:underline-offset-4"
                    >
                      {footerLabel(item.href, item.label, ui.nav)}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav aria-label="Legal and more" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              {ui.footer.moreHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {live(FOOTER_NAV).map((item) => (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    className="text-sm text-muted no-underline transition-colors duration-150 hover:text-accent hover:underline hover:underline-offset-4"
                  >
                    {footerLabel(item.href, item.label, ui.nav)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              {ui.footer.contactHeading}
            </h2>
            <p className="mt-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <AccountLinks
              from="footer"
              className="mt-3 flex flex-wrap gap-x-5"
              linkClassName="inline-flex min-h-[44px] items-center text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
            />
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {ui.footer.safetyLead}{' '}
              <Link
                href={localePath(locale, SAFETY_HREF)}
                className="font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {ui.footer.safetyLink}
              </Link>
              .
            </p>
          </div>
        </div>

        <div
          data-testid="site-footer-legal"
          className="mt-14 flex flex-col gap-4 border-t border-line pt-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2 text-ink">
            <Wordmark width="132px" />
            <span className="text-xs text-muted">
              &copy; {new Date().getFullYear()} {COPYRIGHT_HOLDER}
            </span>
          </span>
          <span className="text-xs text-muted">{OPERATOR_LINE}</span>
        </div>
      </div>
    </footer>
  )
}
