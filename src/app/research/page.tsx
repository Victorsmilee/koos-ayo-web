import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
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
import { CONTACT_EMAIL, RETENTION_PERIOD, intro } from '@/lib/questions'
import { OPERATOR_NAME } from '@/lib/operator'
import { QUIZ_HREF } from '@/lib/nav'
import { researchPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * The research page.
 *
 * Study name, retention period, and contact email are read directly from
 * lib/questions.ts so the site and privacy notice stay in sync.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/research')

  return {
    title: ui.meta.research.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.research.description,
    openGraph: {
      title: ui.meta.research.title,
      description: ui.meta.research.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.research.title,
      description: ui.meta.research.description,
    },
  }
}

export default async function Research() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={researchPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.research.eyebrow}
          title={pages.research.heading}
        >
          {pages.research.intro}
        </PageIntro>

        <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-10">
          <p className="rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
            {pages.research.surveyLanguageNote}
          </p>
        </div>

        {/* Why ----------------------------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <Split
            media={
              <Figure
                {...PHOTOS.reflection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <div className="space-y-10">
              <div>
                <SectionEyebrow>Why bother</SectionEyebrow>
                <SectionTitle>Guessing is cheaper and worse</SectionTitle>
                <Prose>
                  <p className="mt-5 text-lg leading-relaxed text-ink">
                    It would have been faster to build the feature that sounded
                    best in a meeting. The problem with that is you find out in a
                    year, and by then the thing is built.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    So the order of work is set by what people said they need,
                    not by what is most interesting to build. Honest negative
                    answers were the most useful ones we received.
                  </p>
                </Prose>
              </div>
              <div>
                <SectionEyebrow>What it asks about</SectionEyebrow>
                <SectionTitle>The difficult half hour</SectionTitle>
                <Prose>
                  <p className="mt-5 text-lg leading-relaxed text-ink">
                    What happens in a misunderstanding or an argument, what
                    people actually do in the moment, what they wish they had
                    done, and what would have to be true for them to trust
                    anything with it.
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-muted">
                    It is open to people in a relationship and to people who are
                    not. Who you are turns out to matter at least as much as who
                    you are with.
                  </p>
                </Prose>
              </div>
            </div>
          </Split>
        </Section>

        {/* What happens to the answers ----------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>What happens to the answers</SectionEyebrow>
          <SectionTitle>The part most research pages leave out</SectionTitle>
          <div className="mt-10 grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card md:grid-cols-2 lg:grid-cols-3">
            <Fact n="01" title="Anonymous, by design">
              No name and no account. Respondents are asked not to include
              identifying details about themselves or anyone else.
            </Fact>
            <Fact n="02" title="Email kept apart">
              If someone leaves an email address for updates, it is stored in a
              different table with nothing joining it to their answers. Not a
              policy, a schema.
            </Fact>
            <Fact n="03" title="Kept in the European Union">
              The database is in the EU and the code that handles the answers
              runs in Frankfurt.
            </Fact>
            <Fact n="04" title={`Deleted after ${RETENTION_PERIOD}`}>
              Not kept indefinitely in case it is useful one day, which is how
              most data ends up being kept forever.
            </Fact>
            <Fact n="05" title="Published as counts only">
              Anonymous summary statistics across everyone. Never an individual
              answer, never anything anyone typed, and never the faith
              question.
            </Fact>
            <Fact n="06" title="Controlled by one named company">
              {OPERATOR_NAME} is the data controller, and the same name appears
              in the privacy notice and in our record of processing.
            </Fact>
          </div>
          <Prose>
            <p className="mt-8 text-base text-muted">
              The full detail is in the{' '}
              <Link
                className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                href={localePath(locale, '/privacy')}
              >
                privacy notice
              </Link>
              . Questions about the study go to{' '}
              <a
                className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </Prose>

          <div className="mt-10 rounded-koos-lg border border-line bg-raised p-6 shadow-koos-card sm:p-8">
            <h3 className="font-serif text-2xl font-medium text-ink">
              Research study vs. your private KooS account
            </h3>
            <p className="mt-2.5 max-w-prose text-sm leading-relaxed text-muted">
              The study and the product are completely separate activities. Your
              private reflections are never mixed into research datasets.
            </p>
            <div className="mt-6 grid gap-6 border-t border-line pt-6 md:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                  {intro.title} (anonymous research)
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
                  <li>Voluntary anonymous survey with no user account.</li>
                  <li>Published only as aggregate counts across all respondents.</li>
                  <li>Deleted after {RETENTION_PERIOD} and never linked to an app login.</li>
                </ul>
              </div>
              <div className="border-t border-line pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                  Private KooS account (the product)
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink">
                  <li>Private reflection space for one person, with no partner dashboard.</li>
                  <li>Never published, never sold, and never used to train public AI models.</li>
                  <li>Remains under your control to view, edit, export, or delete anytime.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* Findings ------------------------------------------------------- */}
        <Section>
          <Split
            media={
              <Figure
                {...PHOTOS.reconnection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>What came back</SectionEyebrow>
            <SectionTitle>The findings are public</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                The results page is generated from the answers rather than
                written by hand, and it suppresses any group too small to report
                without pointing at somebody.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                It is the same set of numbers we use to decide what to build, not
                a selected version of it.
              </p>
            </Prose>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTA href={localePath(locale, '/results')}>
                {pages.results.heading}
              </CTA>
              <CTA href={localePath(locale, QUIZ_HREF)} tone="secondary">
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

function Fact({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-raised p-7">
      <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
        {n}
      </span>
      <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
        {title}
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{children}</p>
    </div>
  )
}
