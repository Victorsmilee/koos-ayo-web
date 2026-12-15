import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import ProductPreviews from '@/components/product-previews'
import JsonLd from '@/components/json-ld'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
  Split,
} from '@/components/ui/section'
import { PHOTOS } from '@/lib/photos'
import {
  PRICING_HREF,
  PRODUCTS_HREF,
  QUIZ_HREF,
  SAFETY_HREF,
  THERAPISTS_HREF,
} from '@/lib/nav'
import { howItWorksSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getHomeDictionary } from '@/lib/locales/home'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * How KooS would work, step by step.
 *
 * Every sentence about unbuilt capabilities stays in the conditional so
 * scripts/check-claims.py remains green.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/how-it-works')

  return {
    title: ui.meta.howItWorks.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.howItWorks.description,
    openGraph: {
      title: ui.meta.howItWorks.title,
      description: ui.meta.howItWorks.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.howItWorks.title,
      description: ui.meta.howItWorks.description,
    },
  }
}

export default async function HowItWorks() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const home = getHomeDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={howItWorksSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.howItWorks.eyebrow}
          title={pages.howItWorks.heading}
        >
          {pages.howItWorks.intro}
        </PageIntro>

        {/* The 5-step user journey --------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <ol className="grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card lg:grid-cols-2">
            {home.howSteps.map((step, index) => (
              <Stage
                key={step.step}
                n={index + 1}
                title={step.title}
                lead={step.detail}
                spanFull={index === home.howSteps.length - 1}
              >
                {index === 0 ? (
                  <p>
                    <Link
                      href={localePath(locale, QUIZ_HREF)}
                      className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                    >
                      {pages.common.takePatternCheck}
                    </Link>
                  </p>
                ) : null}
              </Stage>
            ))}
          </ol>
        </Section>

        {/* Visual previews ----------------------------------------------- */}
        <Section tone="surface">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <SectionEyebrow>{home.diffEyebrow}</SectionEyebrow>
              <SectionTitle>{home.diffTitle}</SectionTitle>
              <Prose>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {home.diffLead}
                </p>
              </Prose>
            </div>
            <Link
              href={localePath(locale, PRODUCTS_HREF)}
              className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
            >
              {pages.howItWorks.exploreProductsCta}
            </Link>
          </div>
          <ProductPreviews />
        </Section>

        {/* The principle ------------------------------------------------- */}
        <Section>
          <Split
            media={
              <Figure
                {...PHOTOS.pause}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>{home.trustEyebrow}</SectionEyebrow>
            <SectionTitle>{home.trustTitle}</SectionTitle>
            <Prose>
              <ul className="mt-5 space-y-3 text-base leading-relaxed text-muted">
                {home.trustPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </Prose>
          </Split>
        </Section>

        {/* Certified Therapist Directory preview & Pricing --------------- */}
        <Section tone="surface">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-8">
              <SectionEyebrow>{pages.therapists.eyebrow}</SectionEyebrow>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                {pages.therapists.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {pages.therapists.intro}
              </p>
              <p className="mt-5">
                <Link
                  href={localePath(locale, THERAPISTS_HREF)}
                  className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                >
                  {ui.nav.therapists}
                </Link>
              </p>
            </div>

            <div className="rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-8">
              <SectionEyebrow>{pages.pricing.eyebrow}</SectionEyebrow>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                {pages.pricing.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {pages.pricing.intro}
              </p>
              <p className="mt-5 flex flex-wrap gap-5">
                <Link
                  href={localePath(locale, PRICING_HREF)}
                  className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                >
                  {ui.nav.pricing}
                </Link>
                <Link
                  href={localePath(locale, SAFETY_HREF)}
                  className="text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {ui.nav.safety}
                </Link>
              </p>
            </div>
          </div>
        </Section>

        {/* Common questions ---------------------------------------------- */}
        <Section>
          <div className="max-w-2xl">
            <SectionEyebrow>{home.faqEyebrow}</SectionEyebrow>
            <SectionTitle>{home.faqTitle}</SectionTitle>
          </div>
          <dl className="mt-8 grid gap-8 border-t border-line pt-8 md:grid-cols-2 lg:grid-cols-3">
            {home.faqs.slice(0, 3).map((item) => (
              <div key={item.q}>
                <dt className="font-serif text-xl font-medium leading-snug text-ink">
                  {item.q}
                </dt>
                <dd className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* Closing ------------------------------------------------------- */}
        <Section tone="surface">
          <Split
            media={
              <Figure
                {...PHOTOS.family}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>{home.closingEyebrow}</SectionEyebrow>
            <SectionTitle>{home.closingTitle}</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                {home.closingBody}
              </p>
            </Prose>
            <div className="mt-9">
              <CTA href={localePath(locale, QUIZ_HREF)}>
                {pages.common.takePatternCheck}
              </CTA>
            </div>
          </Split>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function Stage({
  n,
  title,
  lead,
  spanFull = false,
  children,
}: {
  n: number
  title: string
  lead: string
  spanFull?: boolean
  children?: React.ReactNode
}) {
  return (
    <li
      className={[
        'bg-raised p-7 sm:p-9',
        spanFull ? 'lg:col-span-2' : '',
      ].join(' ')}
    >
      <div className="flex items-baseline gap-3">
        <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
          {String(n).padStart(2, '0')}
        </span>
        <h2 className="font-serif text-2xl font-medium leading-tight text-ink">
          {title}
        </h2>
      </div>
      <p className="mt-4 text-base font-medium text-ink">{lead}</p>
      {children ? (
        <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
          {children}
        </div>
      ) : null}
    </li>
  )
}
