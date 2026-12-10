import { cookies } from 'next/headers'
import type { Metadata } from 'next'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import TrackedCTA from '@/components/tracked-cta'
import QuizMark from '@/components/quiz-mark'
import JsonLd from '@/components/json-ld'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import { Prose, Section, SectionEyebrow, SectionTitle } from '@/components/ui/section'
import { EXPERIMENT_COOKIE, variantFor } from '@/lib/experiments'
import { PHOTOS } from '@/lib/photos'
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { TOTAL_QUESTIONS } from '@/lib/quiz'
import { homePageSchema } from '@/lib/schema'

/**
 * The KooS home page.
 *
 * WHAT IT IS FOR. One thing: sending someone into the quiz at /your-pattern.
 * Everything else on the page exists to make that a reasonable thing to do,
 * which means answering, in order, what this is, why it is worth two minutes,
 * what happens to what you type, and what this is not.
 *
 * WHY THE COPY STAYS IN THE CONDITIONAL. Brief v2 section 17 gates every AI
 * feature behind survey evidence and none of them is built. The page may say
 * what KooS is for. It may not say what KooS does. `scripts/check-claims.py`
 * fails the build on the difference, and it runs in `npm run verify`.
 */

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  description:
    'KooS is a private relationship coach being built for the moment an ' +
    'argument starts. Answer a few questions and see the pattern you fall ' +
    'into when you disagree.',
  openGraph: {
    title: 'KooS: see the pattern you fall into',
    description:
      'A few questions about what happens when you disagree, and the one ' +
      'thing most likely to change how the next one goes.',
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KooS: see the pattern you fall into',
    description:
      'A few questions about what happens when you disagree, and the one ' +
      'thing most likely to change how the next one goes.',
  },
}

/** The two headlines under test. Promise first, problem second. */
const HERO = {
  a: {
    title: 'Learn how your relationship actually works',
    lead: 'You cannot always choose what you feel. You can learn to choose what you do with it.',
  },
  b: {
    title: 'It is not the argument. It is the next thirty seconds.',
    lead: 'The feeling is rarely the problem. What you do while it is still loud usually is.',
  },
} as const

export default async function HomePage() {
  const jar = await cookies()
  const variant = variantFor('heroHeadline', jar.get(EXPERIMENT_COOKIE)?.value)
  const hero = HERO[variant]

  return (
    <>
      <JsonLd data={homePageSchema()} />
      <SiteHeader />

      <main id="main">
        {/* 1. Hero ------------------------------------------------------- */}
        <Section className="pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SectionEyebrow>Relationship intelligence, in development</SectionEyebrow>
              <SectionTitle
                as="h1"
                className="text-[2.35rem] leading-[1.08] tracking-[-0.028em] sm:text-5xl lg:text-[3.45rem]"
              >
                {hero.title}
              </SectionTitle>
              <Prose>
                <p className="mt-6 text-lg leading-relaxed text-ink sm:text-[1.2rem]">
                  {hero.lead}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Start with the pattern you already have. {TOTAL_QUESTIONS} questions,
                  about two minutes, no account and nothing to download.
                </p>
              </Prose>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedCTA href={QUIZ_HREF} variant={variant} placement="hero">
                  {QUIZ_CTA}
                </TrackedCTA>
                <CTA href="#how-it-works" tone="secondary">
                  See how it would work
                </CTA>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-muted tabular-nums">
                <span>{TOTAL_QUESTIONS} questions</span>
                <span aria-hidden="true" className="text-line-strong">
                  &middot;
                </span>
                <span>About two minutes</span>
                <span aria-hidden="true" className="text-line-strong">
                  &middot;
                </span>
                <span>Private, no account needed</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.heroCouple}
                ratio="3 / 2"
                priority
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
        </Section>

        {/* 2. The feeling the page has to name --------------------------- */}
        <Section tone="surface">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:order-last lg:col-span-6">
              <Figure
                {...PHOTOS.listening}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
            <div className="lg:col-span-6">
              <SectionEyebrow>The hard part</SectionEyebrow>
              <SectionTitle>You already know what you feel</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  Knowing it has never been the difficult bit. The difficult bit is
                  the half minute after, when the feeling is loud and the reply is
                  already half out of your mouth.
                </p>
              </Prose>
              <ol className="mt-8 divide-y divide-line border-t border-line">
                <NumberedPoint n="01">
                  The same argument comes back, in a shape that is almost impossible
                  to see while you are inside it.
                </NumberedPoint>
                <NumberedPoint n="02">
                  A feeling can be completely fair and still produce a reaction that
                  makes things worse.
                </NumberedPoint>
                <NumberedPoint n="03">
                  Therapy helps, and it is rarely available at nine on a Tuesday
                  evening when the argument is actually happening.
                </NumberedPoint>
                <NumberedPoint n="04">
                  One of you often wants to work on it before the other is ready to
                  take part.
                </NumberedPoint>
              </ol>
            </div>
          </div>
        </Section>

        {/* 3. Discover your pattern -------------------------------------- */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow>Start here</SectionEyebrow>
              <SectionTitle>See the pattern you fall into</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  A few questions about what happens when the two of you disagree.
                  At the end you get the one thing most likely to change how the
                  next disagreement goes, and why that one.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  There is no score and no verdict on your relationship. It is a
                  starting point, written so that it is still useful if your partner
                  never reads a word of it.
                </p>
              </Prose>
              <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
                <Fact term={`${TOTAL_QUESTIONS} questions`}>
                  Tap to answer, no typing
                </Fact>
                <Fact term="Two minutes">
                  Finish it on a phone, standing up
                </Fact>
                <Fact term="No account">
                  Read your result without signing up
                </Fact>
              </dl>
              <div className="mt-9">
                <TrackedCTA
                  href={QUIZ_HREF}
                  variant={variant}
                  placement="pattern"
                  tone="secondary"
                >
                  {QUIZ_CTA}
                </TrackedCTA>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.familyToddler}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
        </Section>

        {/* 4. How KooS would work ---------------------------------------- */}
        <Section tone="surface" id="how-it-works">
          <div className="max-w-2xl">
            <SectionEyebrow>The loop</SectionEyebrow>
            <SectionTitle>How KooS would work</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                Not a chat box you have to know what to ask. A short guided path
                through the moment itself, then back again afterwards to say whether
                it helped.
              </p>
            </Prose>
          </div>

          <ol className="mt-12 grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card sm:grid-cols-2 lg:grid-cols-3">
            <Step n={1} title="Something happened">
              Put it down while it is fresh. What happened, what you feel, and what
              you are tempted to do about it.
            </Step>
            <Step n={2} title="Understand it">
              Separate the feeling from the fact, and both from the story you are
              telling yourself. Your side and their possible side can be held at the
              same time, without one of them having to lose.
            </Step>
            <Step n={3} title="Choose a response">
              Pause, calm, curious, constructive, repair, or hold a boundary. You
              pick one, or put it in your own words.
            </Step>
            <Step n={4} title="Act in real life">
              You act, not the app. If it is a message, KooS would show you how it
              might land before you send it. KooS never sends anything for you.
            </Step>
            <Step n={5} title="Say what happened">
              Come back and say how it actually went. Better, the same, or worse.
            </Step>
            <Step n={6} title="It gets more useful">
              Over time the shape of your own pattern becomes visible, and the
              suggestions would start from what has genuinely worked for you before.
            </Step>
          </ol>
        </Section>

        {/* 5. Why this is different -------------------------------------- */}
        <Section>
          <div className="max-w-2xl">
            <SectionEyebrow>The difference</SectionEyebrow>
            <SectionTitle>Why not just ask a chatbot?</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                You can, and it will answer well. It will not remember your
                relationship next week, and it will never find out whether what it
                told you helped.
              </p>
            </Prose>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Compare label="General AI">Ask, then answer.</Compare>
            <Compare label="Couples apps">Prompt, activity, connection.</Compare>
            <Compare label="KooS" highlight>
              Experience, understand, choose, act, measure, learn, improve.
            </Compare>
          </div>
          <Prose>
            <p className="mt-7 text-base text-muted">
              Closing that loop is the whole point. Advice nobody ever measures is
              just advice.
            </p>
          </Prose>
        </Section>

        {/* 6. Privacy and trust ------------------------------------------ */}
        <Section tone="surface">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:order-last lg:col-span-6">
              <Figure
                {...PHOTOS.older}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
            <div className="lg:col-span-6">
              <SectionEyebrow>Private by default</SectionEyebrow>
              <SectionTitle>A safe place to work on yourself</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  Not a window into your relationship for anyone else to look
                  through.
                </p>
              </Prose>
              <ul className="mt-8 divide-y divide-line border-t border-line">
                <CheckPoint>
                  Your account is yours alone. There is no partner view.
                </CheckPoint>
                <CheckPoint>
                  You would be able to see everything KooS holds about you, correct
                  it, or delete it.
                </CheckPoint>
                <CheckPoint>
                  Before anything is kept for the long term, it would ask you first.
                </CheckPoint>
                <CheckPoint>
                  What you write is never sold, and it is never used to advertise to
                  you.
                </CheckPoint>
                <CheckPoint>
                  The quiz on this site stores your answers without your name or your
                  email address.{' '}
                  <a
                    className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                    href="/privacy"
                  >
                    Read the privacy notice
                  </a>
                  .
                </CheckPoint>
              </ul>
            </div>
          </div>
        </Section>

        {/* 7. What KooS is not ------------------------------------------- */}
        <Section>
          <SectionEyebrow>Boundaries</SectionEyebrow>
          <SectionTitle>What KooS is not</SectionTitle>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            <Not title="Not therapy">
              It is coaching, reflection and practice. It will say so when something
              needs a professional, and it will point you to one.
            </Not>
            <Not title="Not a judge">
              It will not decide who was right, and it will not put a label on you or
              on your partner.
            </Not>
            <Not title="Not a monitoring tool">
              It will never help anyone track, test or control a partner.
            </Not>
            <Not title="Not automatic">
              It never sends a message or takes an action for you. You decide, every
              time.
            </Not>
            <Not title="Not a promise">
              No app can guarantee a relationship. KooS is for changing the part that
              is yours to change.
            </Not>
            <Not title="Not finished">
              It is being built in the open, and what gets built first is being
              decided by what people tell us they actually need.
            </Not>
          </ul>
        </Section>

        {/* 8. The last ask ----------------------------------------------- */}
        <Section tone="surface">
          <div className="mx-auto max-w-2xl text-center">
            <QuizMark className="mx-auto mb-6 h-12 w-auto" />
            <SectionEyebrow align="center">Two people, one journey</SectionEyebrow>
            <SectionTitle>Start with your own pattern</SectionTitle>
            <p className="mx-auto mt-5 max-w-prose text-lg leading-relaxed text-muted">
              {TOTAL_QUESTIONS} questions, about two minutes, and you can read the
              result without giving us anything. If it is useful, you can keep it.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <TrackedCTA href={QUIZ_HREF} variant={variant} placement="footer-cta">
                {QUIZ_CTA}
              </TrackedCTA>
            </div>
            <p className="mt-4 text-xs font-medium text-muted">
              No account needed, and you can stop at any point.
            </p>
          </div>
        </Section>
      </main>

      {/* 9. Footer */}
      <SiteFooter />
    </>
  )
}

/* --------------------------------- bits --------------------------------- */

function NumberedPoint({
  n,
  children,
}: {
  n: string
  children: React.ReactNode
}) {
  return (
    <li className="flex items-baseline gap-4 py-4 first:pt-5">
      <span
        aria-hidden="true"
        className="w-6 shrink-0 text-xs font-semibold tracking-eyebrow text-accent tabular-nums"
      >
        {n}
      </span>
      <span className="text-[15px] leading-relaxed text-ink">{children}</span>
    </li>
  )
}

function CheckPoint({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5 py-4 first:pt-5">
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="mt-1 h-4 w-4 shrink-0 text-accent"
        fill="none"
      >
        <path
          d="M3.5 8.5l3 3 6-6.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[15px] leading-relaxed text-ink">{children}</span>
    </li>
  )
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="font-serif text-lg font-medium text-ink tabular-nums">
        {term}
      </dt>
      <dd className="mt-1 text-sm leading-relaxed text-muted">{children}</dd>
    </div>
  )
}

function Step({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <li className="flex flex-col bg-raised p-7 lg:p-8">
      <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
        {String(n).padStart(2, '0')}
      </span>
      <h3 className="mt-3 font-serif text-xl font-medium leading-snug text-ink">
        {title}
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{children}</p>
    </li>
  )
}

function Not({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="border-t border-line-strong/70 pt-5">
      <h3 className="font-serif text-xl font-medium leading-snug text-ink">
        {title}
      </h3>
      <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{children}</p>
    </li>
  )
}

function Compare({
  label,
  children,
  highlight = false,
}: {
  label: string
  children: React.ReactNode
  highlight?: boolean
}) {
  return (
    <div
      className={[
        'flex flex-col justify-between rounded-koos-lg border p-6 sm:p-7',
        highlight
          ? 'border-accent/60 bg-accent-soft shadow-koos-card'
          : 'border-line bg-surface shadow-koos-card',
      ].join(' ')}
    >
      <p
        className={[
          'text-xs font-semibold uppercase tracking-eyebrow',
          highlight ? 'text-accent' : 'text-muted',
        ].join(' ')}
      >
        {label}
      </p>
      <p
        className={[
          'mt-4 leading-relaxed text-ink',
          highlight ? 'font-serif text-xl font-medium' : 'text-base',
        ].join(' ')}
      >
        {children}
      </p>
    </div>
  )
}
