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
} from '@/components/ui/section'
import { PHOTOS } from '@/lib/photos'
import { CONTACT_EMAIL, RETENTION_PERIOD, intro } from '@/lib/questions'
import { OPERATOR_NAME } from '@/lib/operator'
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { researchPageSchema } from '@/lib/schema'

/**
 * The research page.
 *
 * Study name, retention period, and contact email are read directly from
 * lib/questions.ts so the site and privacy notice stay in sync.
 */

export const metadata: Metadata = {
  title: 'Research',
  alternates: { canonical: '/research' },
  description:
    'Why KooS is asking people about their relationships before building ' +
    'anything, what the study collects, and what happens to the answers.',
  openGraph: {
    title: 'The research behind KooS',
    description:
      'Why we are asking before building, what the study collects, and what ' +
      'happens to the answers.',
    url: '/research',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The research behind KooS',
    description:
      'Why we are asking before building, what the study collects, and what ' +
      'happens to the answers.',
  },
}

export default function Research() {
  return (
    <>
      <JsonLd data={researchPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="Research" title="We asked before we built">
          {intro.title} is an anonymous study of what actually happens in
          relationships when things get difficult, and what kind of support
          would genuinely help. It decides what gets built first.
        </PageIntro>

        {/* Why ----------------------------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="space-y-10 lg:col-span-6">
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
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.reflection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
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
                href="/privacy"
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
        </Section>

        {/* Findings ------------------------------------------------------- */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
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
                <CTA href="/results">Read what the research found</CTA>
                <CTA href={QUIZ_HREF} tone="secondary">
                  {QUIZ_CTA}
                </CTA>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.reconnection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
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
