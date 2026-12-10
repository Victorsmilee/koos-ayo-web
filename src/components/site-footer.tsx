import Link from 'next/link'
import Wordmark from '@/components/wordmark'
import { CONTACT_EMAIL, FOOTER_NAV, PRIMARY_NAV, live } from '@/lib/nav'
import { COPYRIGHT_HOLDER, OPERATOR_LINE } from '@/lib/operator'

/**
 * The site footer, on every public page.
 *
 * The link lists come from `lib/nav.ts` and the company constants come from
 * `lib/operator.ts` so header, footer, sitemap, and privacy notice never drift.
 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface px-4 py-14 sm:px-6 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl font-medium tracking-[-0.02em] text-ink">
              Together, with joy.
            </p>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-muted">
              KooS is being built to help you notice the patterns in how you
              and your partner handle the hard moments, and choose how you
              respond to them.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {live(PRIMARY_NAV)
                .filter((i) => i.href !== '/')
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted no-underline transition-colors duration-150 hover:text-accent hover:underline hover:underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <nav aria-label="Legal and more" className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              More
            </h2>
            <ul className="mt-4 space-y-2.5">
              {live(FOOTER_NAV).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted no-underline transition-colors duration-150 hover:text-accent hover:underline hover:underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
              Contact
            </h2>
            <p className="mt-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              KooS is not a crisis service. If you are in immediate danger,
              contact your local emergency services.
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
