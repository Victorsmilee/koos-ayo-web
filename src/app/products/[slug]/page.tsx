import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import Tier1Disclosure from '@/components/tier1-disclosure'
import { ButtonArrow, CTA, ctaClass } from '@/components/ui/button'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { PRODUCTS_HREF, QUIZ_HREF, SAFETY_HREF } from '@/lib/nav'
import { PRODUCTS, getProduct, getRelatedProducts } from '@/lib/products'
import { productDetailSchema } from '@/lib/schema'
import { appSignInHref, localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return {}

  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const localized = pages.productsHub.products[product.slug]
  const path = `${PRODUCTS_HREF}/${product.slug}`
  const alts = localeAlternates(locale, path)
  const headline = localized?.headline ?? product.headline
  const description = localized?.shortDescription ?? product.description

  return {
    title: `${product.name} | ${pages.common.plannedBadge}`,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: description,
    openGraph: {
      title: `${product.name}: ${headline}`,
      description: description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name}: ${headline}`,
      description: description,
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const pages = getPagesDictionary(locale, pseudo)
  const localized = pages.productsHub.products[product.slug]
  const labels = pages.productsHub.detailLabels
  const related = getRelatedProducts(product)
  // Someone on a product page is most likely new; Log in is at the top of the card.
  const signInHref = appSignInHref(locale, { mode: 'create' })

  return (
    <>
      <JsonLd data={productDetailSchema(product)} />
      <SiteHeader />

      <main id="main">
        <div className="mx-auto max-w-content px-4 pt-8 sm:px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href={localePath(locale, '/')}
                  className="no-underline hover:text-accent"
                >
                  {ui.nav.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={localePath(locale, PRODUCTS_HREF)}
                  className="no-underline hover:text-accent"
                >
                  {ui.nav.products}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-medium text-ink">
                {product.name}
              </li>
            </ol>
          </nav>
        </div>

        <PageIntro
          eyebrow={`${localized?.stage ?? product.stage} · ${pages.common.plannedBadge}`}
          title={product.name}
        >
          {localized?.intro ?? product.intro}
        </PageIntro>

        <Section className="pt-8 sm:pt-12 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionEyebrow>{labels.whenToUse}</SectionEyebrow>
              <SectionTitle>{localized?.headline ?? product.headline}</SectionTitle>
              <Prose>
                <p className="mt-4 text-base leading-relaxed text-ink">
                  {localized?.whenYouWouldUseIt ?? product.whenYouWouldUseIt}
                </p>
              </Prose>

              {locale !== 'en' && (
                <p className="mt-5 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
                  {pages.common.languageNoteEnglishOriginal}
                </p>
              )}

              <ol className="mt-8 space-y-5">
                {product.howItWouldHelp.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card"
                  >
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent tabular-nums">
                      {labels.howItHelps} {index + 1}
                    </p>
                    <h2 className="mt-1.5 font-serif text-xl font-medium text-ink">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                  {labels.exampleMoment}
                </p>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink">
                  {product.exampleMoment.situation}
                </p>

                <div className="mt-5 space-y-4 border-t border-line pt-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                      {labels.usualReaction}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {product.exampleMoment.usualReaction}
                    </p>
                  </div>
                  <div className="rounded-koos border border-accent bg-accent-soft p-4">
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                      {labels.steadierMove}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {product.exampleMoment.steadierMove}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-koos-lg border border-line bg-raised p-6 shadow-koos-card sm:p-7">
                <h2 className="font-serif text-xl font-medium text-ink">
                  {labels.boundaries}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                  {product.boundaries.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-accent">
                        &middot;
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                  <Link
                    href={localePath(locale, SAFETY_HREF)}
                    className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
                  >
                    {ui.nav.safety}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section tone="surface">
          <div className="mx-auto max-w-3xl rounded-koos-lg border border-line-strong bg-raised p-7 shadow-koos-card sm:p-10">
            <SectionEyebrow>{pages.common.plannedBadge}</SectionEyebrow>
            <SectionTitle>{labels.nextStepHeading}</SectionTitle>
            <Prose>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {labels.nextStepBody}
              </p>
            </Prose>
            <div className="mt-5">
              <Tier1Disclosure locale={locale} pseudo={pseudo} compact />
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <CTA href={localePath(locale, QUIZ_HREF)}>
                {pages.common.takePatternCheck}
              </CTA>
              <a href={signInHref} className={ctaClass('secondary')}>
                <span>{ui.nav.signUpOrLogIn}</span>
                <ButtonArrow />
              </a>
            </div>
          </div>
        </Section>

        {related.length > 0 && (
          <Section>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <SectionEyebrow>{pages.productsHub.eyebrow}</SectionEyebrow>
                <SectionTitle>{labels.relatedHeading}</SectionTitle>
              </div>
              <Link
                href={localePath(locale, PRODUCTS_HREF)}
                className="text-sm font-semibold text-accent underline underline-offset-4"
              >
                {pages.common.backToProducts}
              </Link>
            </div>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {related.map((item) => {
                const loc = pages.productsHub.products[item.slug]
                return (
                  <article
                    key={item.slug}
                    className="flex flex-col justify-between rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                        {loc?.stage ?? item.stage}
                      </p>
                      <h2 className="mt-2 font-serif text-xl font-medium text-ink">
                        <Link
                          href={localePath(locale, `${PRODUCTS_HREF}/${item.slug}`)}
                          className="no-underline transition-colors hover:text-accent"
                        >
                          {item.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {loc?.shortDescription ?? item.shortDescription}
                      </p>
                    </div>
                    <p className="mt-4">
                      <Link
                        href={localePath(locale, `${PRODUCTS_HREF}/${item.slug}`)}
                        className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                      >
                        {pages.productsHub.exploreFeature}
                      </Link>
                    </p>
                  </article>
                )
              })}
            </div>
          </Section>
        )}
      </main>

      <SiteFooter />
    </>
  )
}
