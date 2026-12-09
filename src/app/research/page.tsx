import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import { CTA } from '@/components/ui/button'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { CONTACT_EMAIL, RETENTION_PERIOD, intro } from '@/lib/questions'
import { OPERATOR_NAME } from '@/lib/operator'
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'

/**
 * The research page.
 *
 * WHY THIS IS A PAGE AND NOT A PARAGRAPH. Two of the three strongest
 * objections in the responses so far were about data security and privacy. A
 * site that asks people about their relationships and then says nothing about
 * what it does with the answers is asking them to take it on trust. This is
 * the page that does not.
 *
 * NOTHING HERE STATES A RESPONDENT COUNT. The production table still holds
 * test rows from 28 Oct, so any number quoted today would be wrong, and a
 * number on a public page is the kind of thing that gets repeated. The
 * findings live at /results, which is generated rather than typed.
 *
 * The study name, the retention period and the contact address are read from
 * lib/questions.ts, which is the instrument itself. The published notice and
 * the Article 30 record in the private repository have to agree with this
 * page, and the only way to guarantee that is to not retype any of it.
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
    type: 'website',
  },
}

export default function Research() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="Research" title="We asked before we built">
          {intro.title} is an anonymous study of what actually happens in
          relationships when things get difficult, and what kind of support
          would genuinely help. It decides what gets built first.
        </PageIntro>

        {/* Why ----------------------------------------------------------- */}
        <Section className="pt-4 sm:pt-6 lg:pt-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionEyebrow>Why bother</SectionEyebrow>
              <SectionTitle>Guessing is cheaper and worse</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  It would have been faster to build the feature that sounded
                  best in a meeting. The problem with that is you find out in a
                  year, and by then the thing is built.
                </p>
                <p className="mt-4 text-base text-muted">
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
                <p className="mt-5 text-lg">
                  What happens in a misunderstanding or an argument, what
                  people actually do in the moment, what they wish they had
                  done, and what would have to be true for them to trust
                  anything with it.
                </p>
                <p className="mt-4 text-base text-muted">
                  It is open to people in a relationship and to people who are
                  not. Who you are turns out to matter at least as much as who
                  you are with.
                </p>
              </Prose>
            </div>
          </div>
        </Section>

        {/* What happens to the answers ----------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>What happens to the answers</SectionEyebrow>
          <SectionTitle>The part most research pages leave out</SectionTitle>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <Fact title="Anonymous, by design">
              No name and no account. Respondents are asked not to include
              identifying details about themselves or anyone else.
            </Fact>
            <Fact title="Email kept apart">
              If someone leaves an email address for updates, it is stored in a
              different table with nothing joining it to their answers. Not a
              policy, a schema.
            </Fact>
            <Fact title="Kept in the European Union">
              The database is in the EU and the code that handles the answers
              runs in Frankfurt.
            </Fact>
            <Fact title={`Deleted after ${RETENTION_PERIOD}`}>
              Not kept indefinitely in case it is useful one day, which is how
              most data ends up being kept forever.
            </Fact>
            <Fact title="Published as counts only">
              Anonymous summary statistics across everyone. Never an individual
              answer, never anything anyone typed, and never the faith
              question.
            </Fact>
            <Fact title="Controlled by one named company">
              {OPERATOR_NAME} is the data controller, and the same name appears
              in the privacy notice and in our record of processing.
            </Fact>
          </div>
          <Prose>
            <p className="mt-8 text-base text-muted">
              The full detail is in the{' '}
              <Link className="font-semibold text-accent underline" href="/privacy">
                privacy notice
              </Link>
              . Questions about the study go to{' '}
              <a
                className="font-semibold text-accent underline"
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
          <SectionEyebrow>What came back</SectionEyebrow>
          <SectionTitle>The findings are public</SectionTitle>
          <Prose>
            <p className="mt-5 text-lg">
              The results page is generated from the answers rather than
              written by hand, and it suppresses any group too small to report
              without pointing at somebody.
            </p>
            <p className="mt-4 text-base text-muted">
              It is the same set of numbers we use to decide what to build, not
              a selected version of it.
            </p>
          </Prose>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTA href="/results">Read what the research found</CTA>
            <CTA href={QUIZ_HREF} tone="secondary">
              {QUIZ_CTA}
            </CTA>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function Fact({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-koos border border-line bg-raised p-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-base text-muted">{children}</p>
    </div>
  )
}
