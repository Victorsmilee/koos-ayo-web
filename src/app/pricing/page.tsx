import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import { CTA } from '@/components/ui/button'
import PricingPlans from '@/components/pricing-plans'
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
 * required. The plans, their prices and what each includes come from
 * `src/lib/plans.ts` through `<PricingPlans>`; nothing about a plan is
 * written here. Every planned capability stays in the conditional for
 * scripts/check-claims.py, which reads that file too.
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
          <PricingPlans
            ctaHref={localePath(locale, QUIZ_HREF)}
            ctaLabel={pages.common.takePatternCheck}
          />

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
