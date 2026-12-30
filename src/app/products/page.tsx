import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import Tier1Disclosure from '@/components/tier1-disclosure'
import JsonLd from '@/components/json-ld'
import { CTA, ButtonArrow, ctaClass } from '@/components/ui/button'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import {
  LOCALE_CONFIG,
  appSignInHref,
  localeAlternates,
  localePath,
} from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'
import { PRODUCTS_HREF, QUIZ_HREF, SAFETY_HREF } from '@/lib/nav'
import { PRODUCTS, type ProductStage } from '@/lib/products'
import { productsHubSchema } from '@/lib/schema'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const meta = getUiDictionary(locale).meta.products
  const alts = localeAlternates(locale, PRODUCTS_HREF)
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

const STAGE_KEYS: readonly {
  stage: ProductStage
  key: 'before' | 'perspective' | 'after'
}[] = [
  { stage: 'Before and during', key: 'before' },
  { stage: 'Perspective and choice', key: 'perspective' },
  { stage: 'Afterwards', key: 'after' },
]

export default async function ProductsPage() {
  const [locale, pseudo] = await Promise.all([
    getServerLocale(),
    getServerPseudo(),
  ])
  const pages = getPagesDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)
  const hub = pages.productsHub
  // Someone on a product page is most likely new; Log in is at the top of the card.
  const signInUrl = appSignInHref(locale, { mode: 'create' })

  return (
    <>
      <JsonLd data={productsHubSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow={hub.eyebrow} title={hub.heading}>
          {hub.intro}
        </PageIntro>

        {STAGE_KEYS.map((group, idx) => {
          const items = PRODUCTS.filter((p) => p.stage === group.stage)
          return (
            <Section
              key={group.stage}
              tone={idx % 2 === 1 ? 'surface' : 'page'}
              className={idx === 0 ? 'pt-8 sm:pt-12 lg:pt-14' : ''}
            >
              <div className="max-w-2xl">
                <SectionEyebrow>{hub.stageHeadings[group.key]}</SectionEyebrow>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => {
                  const local = hub.products[product.slug]
                  const detailHref = localePath(
                    locale,
                    `${PRODUCTS_HREF}/${product.slug}`,
                  )
                  return (
                    <article
                      key={product.slug}
                      className="flex flex-col justify-between rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-7"
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                          {pages.common.plannedBadge}
                        </p>
                        <h2 className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
                          <Link
                            href={detailHref}
                            className="no-underline transition-colors hover:text-accent"
                          >
                            {product.name}
                          </Link>
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {local?.shortDescription ?? product.shortDescription}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-ink">
                          {local?.whenYouWouldUseIt ?? product.whenYouWouldUseIt}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                        <Link
                          href={detailHref}
                          className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                        >
                          {hub.exploreFeature}
                        </Link>
                        <Link
                          href={localePath(locale, QUIZ_HREF)}
                          className="text-xs font-medium text-muted no-underline hover:text-ink"
                        >
                          {pages.common.takePatternCheck}
                        </Link>
                      </div>
                    </article>
                  )
                })}
              </div>
            </Section>
          )
        })}

        <Section tone="surface">
          <div className="mx-auto max-w-3xl rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-10">
            <SectionEyebrow>{ui.nav.yourPattern}</SectionEyebrow>
            <SectionTitle>{hub.notSureHeading}</SectionTitle>
            <Prose>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {hub.notSureBody}
              </p>
            </Prose>
            <div className="mt-5">
              <Tier1Disclosure locale={locale} pseudo={pseudo} compact />
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <CTA href={localePath(locale, QUIZ_HREF)}>
                {pages.common.takePatternCheck}
              </CTA>
              <a href={signInUrl} className={ctaClass('secondary')}>
                <span>{ui.nav.signUpOrLogIn}</span>
                <ButtonArrow />
              </a>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted">
              {ui.footer.safetyLead}{' '}
              <Link
                href={localePath(locale, SAFETY_HREF)}
                className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
              >
                {ui.nav.safety}
              </Link>
              .
            </p>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
