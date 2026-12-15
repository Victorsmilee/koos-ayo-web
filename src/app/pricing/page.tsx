import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import { CTA } from '@/components/ui/button'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { QUIZ_HREF, SAFETY_HREF, THERAPISTS_HREF } from '@/lib/nav'
import { pricingPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getHomeDictionary } from '@/lib/locales/home'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Transparent Early-Access Pricing Preview.
 *
 * Clearly labelled free to test during early access with no payment card
 * required. Every planned capability stays in the conditional for
 * scripts/check-claims.py.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/pricing')

  return {
    title: ui.meta.pricing.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.pricing.description,
    openGraph: {
      title: ui.meta.pricing.title,
      description: ui.meta.pricing.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.pricing.title,
      description: ui.meta.pricing.description,
    },
  }
}

const TIERS = [
  {
    name: 'Free tier',
    price: '0 EUR',
    cadence: 'Always free to start',
    status: 'Available today (pattern check)',
    summary: 'Start privately without a payment card or partner invitation.',
    points: [
      'Full two-minute pattern reflection check with no account required',
      'Primary pattern, secondary tendency, and weekly practical adjustment',
      'Planned access to core reflection check-ins during early access',
      'Private by default with export and deletion controls',
    ],
    highlight: false,
  },
  {
    name: 'KooS Plus',
    price: '59 EUR / year',
    cadence: 'or 7.99 EUR / month (planned)',
    status: 'Free to test during early access',
    summary:
      'Planned full reflection loop designed for recurring everyday moments.',
    points: [
      'Planned Reaction Interrupt and Before You Send tone previews',
      'Planned Challenge Me and Two Truths perspective tools',
      'Planned Outcome Feedback and editable Relationship Playbook',
      'Planned Speak with Soul voice reflection companion',
    ],
    highlight: true,
  },
  {
    name: 'Founding Member',
    price: '4.99 EUR / month',
    cadence: 'Planned early-supporter rate',
    status: 'Opening after early access',
    summary:
      'A lower locked-in rate planned for early testers who help shape the product.',
    points: [
      'Includes everything planned for KooS Plus once paid plans launch',
      'Priority invitations to test planned reflection workflows first',
      'Cancel, export, or erase your account whenever you choose',
      'No payment details collected during early access',
    ],
    highlight: false,
  },
] as const

export default async function PricingPage() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const home = getHomeDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={pricingPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.pricing.eyebrow}
          title={pages.pricing.heading}
        >
          {pages.pricing.intro}
        </PageIntro>

        <Section className="pt-8 sm:pt-12 lg:pt-14">
          {locale !== 'en' && (
            <p className="mb-6 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.common.languageNoteEnglishOriginal}
            </p>
          )}
          <div className="grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={[
                  'flex flex-col justify-between rounded-koos-lg border p-7 shadow-koos-card sm:p-8',
                  tier.highlight
                    ? 'border-accent/60 bg-accent-soft'
                    : 'border-line bg-surface',
                ].join(' ')}
              >
                <div>
                  <p
                    className={[
                      'text-xs font-semibold uppercase tracking-eyebrow',
                      tier.highlight ? 'text-accent' : 'text-muted',
                    ].join(' ')}
                  >
                    {tier.status}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                    {tier.name}
                  </h2>
                  <p className="mt-4 font-serif text-3xl font-medium text-ink tabular-nums">
                    {tier.price}
                  </p>
                  <p className="mt-1 text-sm text-muted">{tier.cadence}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink">
                    {tier.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm leading-relaxed text-ink">
                    {tier.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-accent">
                          &middot;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <CTA
                    href={localePath(locale, QUIZ_HREF)}
                    tone={tier.highlight ? 'primary' : 'secondary'}
                    className="w-full"
                  >
                    {pages.common.takePatternCheck}
                  </CTA>
                </div>
              </div>
            ))}
          </div>

          {/* Future Certified Therapist Directory */}
          <div className="mt-8 rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-9">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                  {pages.therapists.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {pages.therapists.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {pages.therapists.intro}
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <CTA href={localePath(locale, THERAPISTS_HREF)} tone="secondary">
                  {ui.nav.therapists}
                </CTA>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="surface">
          <div className="max-w-2xl">
            <SectionEyebrow>{home.pricingEyebrow}</SectionEyebrow>
            <SectionTitle>{pages.pricing.paidTitle}</SectionTitle>
            <Prose>
              <p className="mt-5 text-base leading-relaxed text-muted">
                {home.pricingLead}
              </p>
              <p className="mt-6 text-sm text-muted">
                <Link
                  href={localePath(locale, '/privacy')}
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {ui.nav.privacy}
                </Link>{' '}
                &middot;{' '}
                <Link
                  href={localePath(locale, SAFETY_HREF)}
                  className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                >
                  {ui.nav.safety}
                </Link>
              </p>
            </Prose>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
