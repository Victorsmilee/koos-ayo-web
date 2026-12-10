import type { Metadata } from 'next'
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
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { howItWorksSchema } from '@/lib/schema'

/**
 * How KooS would work, in detail.
 *
 * Every sentence here stays in the conditional and scripts/check-claims.py
 * guards against present-tense claims for unbuilt features.
 */

export const metadata: Metadata = {
  title: 'How it works',
  alternates: { canonical: '/how-it-works' },
  description:
    'The loop KooS is being built around: capture the moment, understand it, ' +
    'choose a response, act in real life, then say whether it helped.',
  openGraph: {
    title: 'How KooS would work',
    description:
      'Capture the moment, understand it, choose a response, act, then say ' +
      'whether it helped. The loop KooS is being built around.',
    url: '/how-it-works',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How KooS would work',
    description:
      'Capture the moment, understand it, choose a response, act, then say ' +
      'whether it helped.',
  },
}

export default function HowItWorks() {
  return (
    <>
      <JsonLd data={howItWorksSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="How it would work" title="A loop, not a chat box">
          Most advice stops at the advice. The part KooS is being built around
          is what comes after: whether the thing you tried actually helped, and
          what that means for the next time.
        </PageIntro>

        {/* The loop, in order ------------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <ol className="grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card lg:grid-cols-2">
            <Stage
              n={1}
              title="Something happened"
              lead="Put the moment down while it is still fresh."
            >
              <p>
                What happened, what you feel, and what you are tempted to do
                about it. Three short answers, not an essay. The third one
                matters most, because the gap between what you want to do and
                what you end up doing is the thing worth looking at.
              </p>
              <p>
                This is the step that would run fastest, because it has to work
                while you are still angry.
              </p>
            </Stage>

            <Stage
              n={2}
              title="Understand it"
              lead="Separate the feeling, the fact, and the story."
            >
              <p>
                A feeling is real whether or not it is accurate about the other
                person. Most arguments run on the story in between, which is
                the part nobody says out loud.
              </p>
              <p>
                <Term>Two Truths</Term> is the planned name for holding your
                side and their possible side at the same time, without either
                one having to lose for the other to be heard.{' '}
                <Term>Challenge Me</Term> is the opposite, and it is opt in: ask
                for it and the reply would push back on your version rather
                than agree with it.
              </p>
            </Stage>

            <Stage
              n={3}
              title="Choose a response"
              lead="Six directions, and you pick one."
            >
              <p>
                Pause, calm, curious, constructive, repair, or hold a boundary.
                Each one would come with a suggested way to say it, which you
                can use, edit, or ignore entirely.
              </p>
              <p>
                <Term>Reaction Interrupt</Term> is the planned name for the
                short pause before that choice. Not a lecture. A few seconds
                and a question, at the point where the next thing you say is
                about to decide the next hour.
              </p>
            </Stage>

            <Stage
              n={4}
              title="Act in real life"
              lead="You act. The app does not."
            >
              <p>
                If what you have chosen is a message, <Term>Before You Send</Term>{' '}
                is the planned name for reading it back the way it is likely to
                land, before it is sent. Tone, not spelling.
              </p>
              <p>
                KooS never sends a message for you, and it never contacts
                anybody on your behalf. That is a rule, not a setting, and it
                does not have an off switch.
              </p>
            </Stage>

            <Stage
              n={5}
              title="Say what happened"
              lead="Better, the same, or worse."
            >
              <p>
                <Term>Outcome Feedback</Term> is the planned name for the step
                almost nothing else asks for. One tap, a day later. It is the
                only honest way to find out whether any of this is worth your
                time.
              </p>
              <p>
                It is also the step that makes the rest of the loop mean
                anything. Advice nobody ever measures is just advice.
              </p>
            </Stage>

            <Stage
              n={6}
              title="It gets more useful"
              lead="Your own pattern, written down."
            >
              <p>
                <Term>Relationship Playbook</Term> is the planned name for what
                builds up out of step five: the responses that have worked for
                you before, and the ones that have not, in your own situation
                rather than in general.
              </p>
              <p>
                It would be a list you can read, correct and delete. Not a score
                and not a profile of your partner.
              </p>
            </Stage>
          </ol>
        </Section>

        {/* The principle ------------------------------------------------- */}
        <Section tone="surface">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow>The rule underneath it</SectionEyebrow>
              <SectionTitle>It has to work on your own</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  In most relationships one person is ready to work on things
                  before the other one is. A product that needs both of you on
                  day one is a product that helps nobody on day one.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  So everything above is written for one person. There is no
                  partner view, no shared feed, and no invitation anybody has to
                  accept before you get value. If your partner joins later, good.
                  If they never do, none of this stops working.
                </p>
              </Prose>
            </div>
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.pause}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
        </Section>

        {/* Where it is ---------------------------------------------------- */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow>Where this is</SectionEyebrow>
              <SectionTitle>None of this is built yet</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  Everything on this page is in the conditional for a reason. The
                  order these get built in is being decided by what people tell us
                  they actually need, not by which one is the most interesting to
                  build.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  The quiz is the part that exists today. It takes about two
                  minutes, it asks what happens when you disagree, and it ends with
                  the one thing most likely to change how the next one goes.
                </p>
              </Prose>
              <div className="mt-9">
                <CTA href={QUIZ_HREF}>{QUIZ_CTA}</CTA>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.family}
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

/** A product name. Set apart so a reader can see it is a name, not a verb. */
function Term({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>
}

function Stage({
  n,
  title,
  lead,
  children,
}: {
  n: number
  title: string
  lead: string
  children: React.ReactNode
}) {
  return (
    <li className="bg-raised p-7 sm:p-9">
      <div className="flex items-baseline gap-3">
        <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
          {String(n).padStart(2, '0')}
        </span>
        <h2 className="font-serif text-2xl font-medium leading-tight text-ink">
          {title}
        </h2>
      </div>
      <p className="mt-4 text-base font-medium text-ink">{lead}</p>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-muted">
        {children}
      </div>
    </li>
  )
}
