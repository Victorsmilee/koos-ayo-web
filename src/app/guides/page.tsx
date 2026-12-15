import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import {
  PageIntro,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { GUIDES } from '@/lib/guides'
import { PHOTOS } from '@/lib/photos'
import { QUIZ_HREF, SAFETY_HREF } from '@/lib/nav'
import { guidesHubSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Problem-Led Content Hub (/guides).
 *
 * Built around the real questions people search for after a difficult
 * conversation, using unboxed typographic metadata and calm editorial cadence.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/guides')

  return {
    title: ui.meta.guides.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.guides.description,
    openGraph: {
      title: ui.meta.guides.title,
      description: ui.meta.guides.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.guides.title,
      description: ui.meta.guides.description,
    },
  }
}

export default async function GuidesHubPage() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={guidesHubSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.guides.eyebrow}
          title={pages.guides.heading}
        >
          {pages.guides.intro}
        </PageIntro>

        <Section className="pt-8 sm:pt-12 lg:pt-14">
          {locale !== 'en' && (
            <p className="mb-6 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.guides.englishArticleNote}
            </p>
          )}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => {
              const photo = PHOTOS[guide.photoId]
              const href = localePath(locale, `/guides/${guide.slug}`)
              return (
                <article
                  key={guide.slug}
                  className="flex flex-col overflow-hidden rounded-koos-lg border border-line bg-surface shadow-koos-card"
                >
                  <Figure
                    {...photo}
                    ratio="3 / 2"
                    className="rounded-none border-0 shadow-none"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-muted">
                      <span className="font-semibold text-accent">
                        {guide.category}
                      </span>{' '}
                      &middot; {guide.readingTime}
                    </p>
                    <h2 className="mt-2.5 font-serif text-xl font-medium leading-snug text-ink">
                      <Link
                        href={href}
                        className="no-underline transition-colors hover:text-accent"
                      >
                        {guide.title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {guide.description}
                    </p>
                    <p className="mt-5">
                      <Link
                        href={href}
                        className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                      >
                        {pages.common.readMore}
                      </Link>
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </Section>

        <Section tone="surface">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <SectionEyebrow>{pages.productsHub.notSureHeading}</SectionEyebrow>
              <SectionTitle>{pages.common.takePatternCheck}</SectionTitle>
              <p className="mt-4 max-w-prose text-base leading-relaxed text-muted">
                {pages.productsHub.notSureBody}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
              <CTA href={localePath(locale, QUIZ_HREF)}>
                {pages.common.takePatternCheck}
              </CTA>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted">
            <Link
              href={localePath(locale, SAFETY_HREF)}
              className="font-semibold text-ink underline underline-offset-4 hover:text-accent"
            >
              {ui.nav.safety}
            </Link>
          </p>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
