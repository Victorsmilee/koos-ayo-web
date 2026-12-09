import Link from 'next/link'
import Wordmark from '@/components/wordmark'
import { CONTACT_EMAIL, FOOTER_NAV, PRIMARY_NAV, live } from '@/lib/nav'
import { COPYRIGHT_HOLDER, OPERATOR_LINE } from '@/lib/operator'

/**
 * The site footer, on every public page.
 *
 * The link lists come from `lib/nav.ts`, the same source the header and the
 * sitemap read, so a page cannot exist in one and be missing from another.
 *
 * The company name and copyright holder come from `operator.ts`, never typed
 * here: the published privacy notice reads the same constants, and a regulator
 * compares the notice against the Article 30 record. Two spellings of one
 * company reads as two organisations.
 */
export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-content">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-xl text-ink">Together, with joy.</p>
            <p className="mt-3 max-w-prose text-sm text-muted">
              KooS is being built to help you notice the patterns in how you
              and your partner handle the hard moments, and choose how you
              respond to them.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-ink">Explore</h2>
            <ul className="mt-3 space-y-2">
              {live(PRIMARY_NAV)
                .filter((i) => i.href !== '/')
                .map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted underline underline-offset-4 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal and more">
            <h2 className="text-sm font-semibold text-ink">More</h2>
            <ul className="mt-3 space-y-2">
              {live(FOOTER_NAV).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted underline underline-offset-4 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">Contact</h2>
            <p className="mt-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-muted underline underline-offset-4 hover:text-ink"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-4 text-sm text-muted">
              KooS is not a crisis service. If you are in immediate danger,
              contact your local emergency services.
            </p>
          </div>
        </div>

        {/*
          The operating company, named where anyone can find it. Stacked on a
          phone and split left and right from sm upwards, so the attribution
          never crowds the copyright at 390px. The hairline above it is the
          three-layer rule: a new band needs an edge, not just a gap.
        */}
        <div
          data-testid="site-footer-legal"
          className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Logo and copyright together on the left, the operating company
              on the right. Product Owner instruction, and the wordmark carries
              an explicit width because footer type is 14px and the mark's
              default em sizing would land it under the 120px minimum in
              docs/brand/foundations/usage.md. */}
          <span className="flex items-center gap-3 text-ink">
            <Wordmark width="128px" />
            <span className="text-muted">
              &copy; {new Date().getFullYear()} {COPYRIGHT_HOLDER}
            </span>
          </span>
          <span>{OPERATOR_LINE}</span>
        </div>
      </div>
    </footer>
  )
}
