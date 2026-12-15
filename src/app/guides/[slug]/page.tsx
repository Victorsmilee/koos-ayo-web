import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import GuideShareCard from '@/components/guide-share-card'
import PageEvent from '@/components/page-event'
import JsonLd from '@/components/json-ld'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import { Section } from '@/components/ui/section'
import { getGuide, getRelatedGuides } from '@/lib/guides'
import { GUIDES_HREF, QUIZ_HREF, SAFETY_HREF } from '@/lib/nav'
import { PHOTOS } from '@/lib/photos'
import { guideArticleSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Reusable Article Template for /guides/[slug].
 *
 * Includes clear H1 + H2/H3 structure, unboxed reading time metadata,
 * privacy-safe article_read event, calm mid-article quiz callout, end-of-article
 * quiz CTA, related guides, internal links to /how-it-works and /safety,
 * ready-to-share quote card, and Article + BreadcrumbList JSON-LD.
 */

export const dynamic = 'force-dynamic'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) return {}

  const locale = await getServerLocale()
  const alts = localeAlternates(locale, `/guides/${guide.slug}`)

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    openGraph: {
      title: guide.title,
      description: guide.description,
      url: alts.canonical,
      type: 'article',
      publishedTime: guide.publishedDate,
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.title,
      description: guide.description,
    },
  }
}

export default async function GuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const guide = getGuide(slug)
  if (!guide) notFound()

  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)
  const photo = PHOTOS[guide.photoId]
  const related = getRelatedGuides(guide)
  const midIndex = Math.max(0, Math.floor(guide.sections.length / 2) - 1)

  return (
    <>
      <JsonLd data={guideArticleSchema(guide)} />
      <PageEvent type="article" slug={guide.slug} />
      <SiteHeader />

      <main id="main">
        <Section className="pb-10 pt-10 sm:pb-12 sm:pt-14 lg:pt-16">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-muted">
              <Link
                href={localePath(locale, GUIDES_HREF)}
                className="text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
              >
                {ui.nav.guides}
              </Link>
              <span aria-hidden="true" className="mx-2 text-line-strong">
                /
              </span>
              <span>{guide.category}</span>
            </nav>

            {locale !== 'en' && (
              <p className="mt-4 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
                {pages.guides.englishArticleNote}
              </p>
            )}

            <p className="mt-5 text-xs font-semibold uppercase tracking-eyebrow text-accent">
              {guide.category} &middot; {guide.readingTime}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-medium leading-[1.12] tracking-[-0.025em] text-ink sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {guide.intro}
            </p>

            <div className="mt-8">
              <Figure
                {...photo}
                ratio="3 / 2"
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>

            <article className="mt-10 space-y-10">
              {guide.sections.map((section, idx) => (
                <div key={section.heading}>
                  <section>
                    <h2 className="font-serif text-2xl font-medium leading-tight text-ink sm:text-[1.7rem]">
                      {section.heading}
                    </h2>
                    <div className="mt-4 space-y-4 text-base leading-relaxed text-ink">
                      {section.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>

                    {section.subpoints ? (
                      <div className="mt-6 space-y-5 border-t border-line pt-5">
                        {section.subpoints.map((sub) => (
                          <div key={sub.heading}>
                            <h3 className="font-serif text-lg font-medium text-ink">
                              {sub.heading}
                            </h3>
                            <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                              {sub.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </section>

                  {/* Calm mid-article quiz callout */}
                  {idx === midIndex ? (
                    <aside className="mt-10 rounded-koos-lg border border-accent/40 bg-accent-soft p-6 sm:p-7">
                      <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                        {pages.productsHub.notSureHeading}
                      </p>
                      <p className="mt-2 font-serif text-xl font-medium leading-snug text-ink">
                        {locale === 'en'
                          ? 'Not sure which reaction shows up most for you?'
                          : pages.common.takePatternCheck}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink">
                        {pages.productsHub.notSureBody}
                      </p>
                      <p className="mt-4">
                        <Link
                          href={localePath(locale, QUIZ_HREF)}
                          className="text-sm font-semibold text-accent underline decoration-accent/60 underline-offset-4 hover:decoration-accent"
                        >
                          {pages.common.takePatternCheck}
                        </Link>
                      </p>
                    </aside>
                  ) : null}
                </div>
              ))}
            </article>

            {/* Safety callout where relevant */}
            {guide.safetyRelevant ? (
              <div className="mt-10 rounded-koos-lg border border-line bg-surface p-5 text-sm leading-relaxed text-muted">
                <strong className="font-semibold text-ink">
                  {pages.safety.eyebrow}:
                </strong>{' '}
                {pages.safety.notForAbuseBody}{' '}
                <Link
                  href={localePath(locale, SAFETY_HREF)}
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {ui.nav.safety}
                </Link>
                .
              </div>
            ) : null}

            {/* Clean share card for ready-made GTM social sharing */}
            <GuideShareCard
              slug={guide.slug}
              title={guide.title}
              quote={guide.shareQuote}
            />

            {/* End-of-article CTA */}
            <div className="mt-10 rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                {pages.productsHub.notSureHeading}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                {pages.common.takePatternCheck}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {pages.productsHub.notSureBody}{' '}
                <Link
                  href={localePath(locale, '/how-it-works')}
                  className="font-semibold text-accent underline underline-offset-4"
                >
                  {ui.nav.howItWorks}
                </Link>
                .
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <CTA href={localePath(locale, QUIZ_HREF)}>
                  {pages.common.takePatternCheck}
                </CTA>
                <Link
                  href={localePath(locale, GUIDES_HREF)}
                  className="text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {pages.common.backToGuides}
                </Link>
              </div>
            </div>
          </div>
        </Section>

        {/* Related guides */}
        {related.length > 0 ? (
          <Section tone="surface">
            <div className="mx-auto max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                {pages.guides.eyebrow}
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                {pages.common.backToGuides}
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={localePath(locale, `/guides/${item.slug}`)}
                    className="block rounded-koos-lg border border-line bg-raised p-6 no-underline shadow-koos-card transition-colors hover:border-accent"
                  >
                    <p className="text-xs font-medium text-muted">
                      <span className="font-semibold text-accent">
                        {item.category}
                      </span>{' '}
                      &middot; {item.readingTime}
                    </p>
                    <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </Section>
        ) : null}
      </main>

      <SiteFooter />
    </>
  )
}
