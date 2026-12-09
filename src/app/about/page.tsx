import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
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
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { OPERATOR_ADDRESS, OPERATOR_COUNTRY, OPERATOR_NAME } from '@/lib/operator'

/**
 * About KooS.
 *
 * WHAT THIS PAGE IS NOT. It is not the strategy. This repository is public,
 * so pricing, roadmap and competitive positioning stay in the private
 * repository; see the CLAUDE.md rule. What belongs here is what anyone would
 * reasonably want to know before typing something personal into a website:
 * what this is, who is behind it, where they are, and what they believe.
 *
 * The company details come from lib/operator.ts rather than being typed in,
 * because the footer and the privacy notice read the same constants and a
 * regulator compares the published notice against the Article 30 record. Two
 * spellings of one company reads as two companies.
 */

export const metadata: Metadata = {
  title: 'About KooS',
  alternates: { canonical: '/about' },
  description:
    'KooS means together, with joy. What it is being built for, who is ' +
    'building it, and the one rule that decides what goes in.',
  openGraph: {
    title: 'About KooS',
    description:
      'What KooS is being built for, who is building it, and the one rule ' +
      'that decides what goes in.',
    type: 'website',
  },
}

export default function About() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="About" title="Together, with joy">
          KOOS-AYO means together, with joy. In writing we use the short form,
          KooS. It is a togetherness product that takes conflict seriously,
          rather than a conflict tool with a friendly coat of paint.
        </PageIntro>

        {/* Why ----------------------------------------------------------- */}
        <Section className="pt-4 sm:pt-6 lg:pt-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionEyebrow>Why we started</SectionEyebrow>
              <SectionTitle>The gap is not knowledge</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  There is no shortage of good relationship advice. There is a
                  shortage of help at nine on a Tuesday evening, in the half
                  minute between feeling something and doing something about it.
                </p>
                <p className="mt-4 text-base text-muted">
                  Therapy is valuable and most people cannot reach it in that
                  half minute. A general chatbot will answer well and will not
                  remember your relationship next week, or ever find out whether
                  what it told you helped. KooS is being built for that gap and
                  nothing wider.
                </p>
              </Prose>
            </div>
            <Figure
              {...PHOTOS.walking}
              ratio="3 / 2"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </Section>

        {/* Beliefs -------------------------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>What we hold to</SectionEyebrow>
          <SectionTitle>Four things that decide what goes in</SectionTitle>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Belief title="You are the only person you can change">
              Everything is written for one person working on their own side of
              it. Nothing here is for getting someone else to behave
              differently, and nothing would be built to help with that.
            </Belief>
            <Belief title="Private means private">
              No partner view, no shared feed, no way for anyone else to read
              what you wrote. Relationship content is the most sensitive thing
              a person can type into a website, and it is treated that way.
            </Belief>
            <Belief title="Measure it or do not claim it">
              The point of asking whether something helped is that we find out
              when it did not. A product that never asks can never be wrong,
              which is a comfortable place for us and a useless one for you.
            </Belief>
            <Belief title="Evidence before features">
              What gets built first is being decided by what people tell us they
              need. That is slower than building the interesting thing first,
              and it is the reason the survey exists.
            </Belief>
          </div>
        </Section>

        {/* Who ------------------------------------------------------------ */}
        <Section>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Figure
              {...PHOTOS.older}
              ratio="3 / 2"
              sizes="(max-width: 1024px) 100vw, 640px"
              className="lg:order-last"
            />
            <div>
              <SectionEyebrow>Who is behind it</SectionEyebrow>
              <SectionTitle>{OPERATOR_NAME}</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  KooS is developed and operated by {OPERATOR_NAME}, registered
                  in {OPERATOR_COUNTRY} at {OPERATOR_ADDRESS}.
                </p>
                <p className="mt-4 text-base text-muted">
                  The same company is the data controller for the research
                  study, which means the name on this page, the name in the{' '}
                  <Link className="font-semibold text-accent underline" href="/privacy">
                    privacy notice
                  </Link>{' '}
                  and the name in our record of processing are deliberately the
                  same name. A small thing that is easy to get wrong and
                  unpleasant to explain afterwards.
                </p>
                <p className="mt-4 text-base text-muted">
                  The site runs in Frankfurt and the database is in the European
                  Union.
                </p>
              </Prose>
            </div>
          </div>
        </Section>

        {/* Status --------------------------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>Where this is</SectionEyebrow>
          <SectionTitle>In development, in the open</SectionTitle>
          <Prose>
            <p className="mt-5 text-lg">
              There is no product behind a sign in yet. What exists today is the
              quiz and the research. Everything described on this site as
              planned is exactly that, and we would rather say so than let a
              well written page imply otherwise.
            </p>
            <p className="mt-4 text-base text-muted">
              If you want to see where it is going, the{' '}
              <Link className="font-semibold text-accent underline" href="/research">
                research page
              </Link>{' '}
              explains what we have been asking people and why.
            </p>
          </Prose>
          <div className="mt-8">
            <CTA href={QUIZ_HREF}>{QUIZ_CTA}</CTA>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function Belief({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-koos border border-line bg-raised p-6">
      <h3 className="font-serif text-xl leading-tight">{title}</h3>
      <p className="mt-3 text-base text-muted">{children}</p>
    </div>
  )
}
