import { connection } from 'next/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import TrackedCTA from '@/components/tracked-cta'
import ProductPreviews from '@/components/product-previews'
import QuizMark from '@/components/quiz-mark'
import JsonLd from '@/components/json-ld'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import {
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
  Split,
} from '@/components/ui/section'
import { VARIANT_PARAM, assignVariant } from '@/lib/experiments'
import { LOCALE_CONFIG, localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getHomeDictionary } from '@/lib/locales/home'
import { getUiDictionary } from '@/lib/locales/ui'
import { PHOTOS } from '@/lib/photos'
import {
  GUIDES_HREF,
  PRICING_HREF,
  QUIZ_HREF,
  SAFETY_HREF,
} from '@/lib/nav'
import { homePageSchema } from '@/lib/schema'
import { PLAN_ORDER, PLANS, formatPrice } from '@/lib/plans'

/**
 * The KooS home page.
 *
 * Keeps one clear conversion path into the pattern check at QUIZ_HREF while
 * answering what KooS is, how the loop would work in plain language, what
 * makes it different from a generic chatbot, how privacy works, and what it
 * is not.
 *
 * WHY THE COPY STAYS IN THE CONDITIONAL. Brief v2 section 17 gates every AI
 * feature behind survey evidence and none of them is built. The page may say
 * what KooS is for. It may not say what KooS does. `scripts/check-claims.py`
 * fails the build on the difference, and it runs in `npm run verify`.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const meta = getUiDictionary(locale).meta.home
  const alts = localeAlternates(locale, '/')
  return {
    title: meta.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: alts.canonical,
      locale: LOCALE_CONFIG[locale].ogLocale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  }
}

/**
 * The two headlines under test. Outcome first, moment second.
 *
 * `a` must stay word for word identical to `heroTitleA` in the dictionary:
 * English reads this const and every other language reads the dictionary, so
 * a change made in one place and not the other quietly gives English a
 * different headline from the other five.
 *
 * ONLY the headline varies. Each arm used to carry its own English lead as
 * well, and both of them opened with the same sentence as a standalone
 * partner line printed directly underneath, so an English visitor read "Your
 * partner does not need to join." twice in a row. It also meant English read
 * a different lead from every other language. The lead now comes from the
 * dictionary in every locale, carries that sentence once at its end, and the
 * split test measures the one thing it names.
 */
const HERO = {
  a: { title: 'Understand your relationship patterns. Change how you respond.' },
  b: { title: 'It is not the argument. It is the next thirty seconds.' },
} as const

export default async function HomePage() {
  // Rendered per request, so each view draws its own variant. Nothing about
  // the draw is stored on the device (Product Owner decision, 24 Dec 2026);
  // the letter travels with the click, on the quiz link. See experiments.ts.
  await connection()
  const [locale, pseudo] = await Promise.all([getServerLocale(), getServerPseudo()])
  const variant = assignVariant()
  const quizHref = `${QUIZ_HREF}?${VARIANT_PARAM}=${variant}`
  const home = getHomeDictionary(locale, pseudo)
  const heroTitle =
    locale === 'en' && !pseudo
      ? HERO[variant].title
      : variant === 'a'
        ? home.heroTitleA
        : home.heroTitleB
  const heroLead = home.heroLead

  const comparisonPairs = home.isItems.map((isText, idx) => ({
    is: isText,
    isNot: home.isntItems[idx] ?? '',
  }))

  return (
    <>
      <JsonLd data={homePageSchema(locale)} />
      <SiteHeader />

      <main id="main">
        {/* 1. Hero ------------------------------------------------------- */}
        <Section className="pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-[4.5rem] lg:pt-20">
          <Split
            media={
              <Figure
                {...PHOTOS.heroCouple}
                ratio="3 / 2"
                priority
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>{home.heroEyebrow}</SectionEyebrow>
            <SectionTitle
              as="h1"
              className="text-[2.35rem] leading-[1.08] tracking-[-0.028em] sm:text-5xl lg:text-[3.45rem]"
            >
              {heroTitle}
            </SectionTitle>
            <Prose>
              <p className="mt-6 text-lg leading-relaxed text-ink sm:text-[1.2rem]">
                {heroLead}
              </p>
            </Prose>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedCTA href={quizHref} variant={variant} placement="hero">
                {home.heroCta}
              </TrackedCTA>
              <CTA href="#how-it-works" tone="secondary">
                {home.heroSecondaryCta}
              </CTA>
            </div>
            <p className="mt-7 text-xs font-medium text-muted tabular-nums">
              {home.heroPrivacyLine}
            </p>
          </Split>
        </Section>

        {/* 2. Plain-language 5-step walkthrough -------------------------- */}
        <Section id="how-it-works" tone="surface">
          <div className="max-w-2xl">
            <SectionEyebrow>{home.howEyebrow}</SectionEyebrow>
            <SectionTitle>{home.howTitle}</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {home.howLead}
              </p>
            </Prose>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card sm:grid-cols-2 lg:grid-cols-5">
            {home.howSteps.map((s) => (
              <Step key={s.step} n={s.step} title={s.title}>
                {s.detail}
              </Step>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
            <Link
              href={localePath(locale, '/how-it-works')}
              className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              {home.howReadFull}
            </Link>
            <Link
              href={localePath(locale, GUIDES_HREF)}
              className="font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {getUiDictionary(locale, pseudo).nav.guides}
            </Link>
          </div>
        </Section>

        {/* 3. Visual previews: Why not just a generic chatbot ------------ */}
        <Section>
          <div className="max-w-2xl">
            <SectionEyebrow>{home.diffEyebrow}</SectionEyebrow>
            <SectionTitle>{home.diffTitle}</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {home.diffLead}
              </p>
            </Prose>
          </div>

          <ProductPreviews />
        </Section>

        {/* 4. What KooS is / What KooS is not table ---------------------- */}
        <Section tone="surface">
          <div className="max-w-2xl">
            <SectionEyebrow>{home.isIsntEyebrow}</SectionEyebrow>
            <SectionTitle>{home.isIsntTitle}</SectionTitle>
          </div>

          <div className="mt-10 overflow-hidden rounded-koos-lg border border-line bg-raised shadow-koos-card">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th
                    scope="col"
                    className="w-1/2 px-6 py-4 text-xs font-semibold uppercase tracking-eyebrow text-accent sm:px-8"
                  >
                    {home.isColHeading}
                  </th>
                  <th
                    scope="col"
                    className="w-1/2 border-l border-line px-6 py-4 text-xs font-semibold uppercase tracking-eyebrow text-muted sm:px-8"
                  >
                    {home.isntColHeading}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparisonPairs.map((row) => (
                  <tr key={row.is}>
                    <td className="align-top px-6 py-5 text-[15px] leading-relaxed text-ink sm:px-8">
                      {row.is}
                    </td>
                    <td className="align-top border-l border-line px-6 py-5 text-[15px] leading-relaxed text-muted sm:px-8">
                      {row.isNot}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6">
            <Figure
              {...PHOTOS.listening}
              ratio="3 / 2"
              sizes="(max-width: 640px) 50vw, 560px"
            />
            <Figure
              {...PHOTOS.familyToddler}
              ratio="3 / 2"
              sizes="(max-width: 640px) 50vw, 560px"
            />
          </div>
        </Section>

        {/* 5. Transparent Early-Access Pricing Preview ------------------- */}
        <Section>
          <div className="rounded-koos-lg border border-line bg-surface p-7 shadow-koos-card sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionEyebrow>{home.pricingEyebrow}</SectionEyebrow>
                <SectionTitle>{home.pricingTitle}</SectionTitle>
                <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
                  {home.pricingLead}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
                <CTA href={localePath(locale, PRICING_HREF)} tone="secondary">
                  {home.pricingLink}
                </CTA>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
              {PLAN_ORDER.map((id) => {
                const { monthly, yearly } = PLANS[id].priceCents
                const per = home.pricingPer
                return (
                  <div
                    key={id}
                    className="rounded-koos border border-line bg-raised p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                      {PLANS[id].name}
                    </p>
                    <p className="mt-1.5 font-serif text-xl font-medium text-ink">
                      {monthly === 0
                        ? formatPrice(0, locale)
                        : `${formatPrice(monthly, locale)}/${per.month} ${per.or} ${formatPrice(yearly, locale)}/${per.year}`}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {home.pricingTierNotes[id]}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </Section>

        {/* 6. Prominent Trust & Privacy Band ----------------------------- */}
        <Section tone="surface">
          <Split
            media={
              <Figure
                {...PHOTOS.older}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>{home.trustEyebrow}</SectionEyebrow>
            <SectionTitle>{home.trustTitle}</SectionTitle>
            <ul className="mt-6 space-y-3 text-base leading-relaxed text-ink">
              {home.trustPoints.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-accent">
                    &middot;
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-6 text-sm">
              <Link
                href={localePath(locale, '/privacy')}
                className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
              >
                {home.trustPrivacyLink}
              </Link>
              <Link
                href={localePath(locale, SAFETY_HREF)}
                className="font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {home.trustSafetyLink}
              </Link>
            </div>
          </Split>
        </Section>

        {/* 7. Common questions (matches FAQPage JSON-LD) ----------------- */}
        <Section>
          <div className="max-w-2xl">
            <SectionEyebrow>{home.faqEyebrow}</SectionEyebrow>
            <SectionTitle>{home.faqTitle}</SectionTitle>
          </div>
          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:grid-cols-2">
            {home.faqs.map((item) => (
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

        {/* 8. Final CTA ------------------------------------------------- */}
        <Section tone="surface">
          <div className="mx-auto max-w-2xl text-center">
            <QuizMark className="mx-auto mb-6 h-12 w-auto" />
            <SectionEyebrow align="center">{home.closingEyebrow}</SectionEyebrow>
            <SectionTitle>{home.closingTitle}</SectionTitle>
            <p className="mx-auto mt-5 max-w-prose text-lg leading-relaxed text-muted">
              {home.closingBody}
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <TrackedCTA href={quizHref} variant={variant} placement="footer-cta">
                {home.closingCta}
              </TrackedCTA>
            </div>
            <p className="mt-4 text-xs font-medium text-muted">
              {home.heroPrivacyLine}
            </p>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

/* --------------------------------- bits --------------------------------- */

function Step({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <li className="flex flex-col bg-raised p-6 lg:p-7">
      <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
        {n}
      </span>
      <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
        {title}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{children}</p>
    </li>
  )
}
