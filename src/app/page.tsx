import { cookies } from 'next/headers'
import type { Metadata } from 'next'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import TrackedCTA from '@/components/tracked-cta'
import Figure from '@/components/ui/figure'
import { CTA } from '@/components/ui/button'
import { Prose, Section, SectionEyebrow, SectionTitle } from '@/components/ui/section'
import { EXPERIMENT_COOKIE, variantFor } from '@/lib/experiments'
import { PHOTOS } from '@/lib/photos'
import { QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { TOTAL_QUESTIONS } from '@/lib/quiz'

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
 *
 * Every claim traces to an approved document:
 *   positioning and the loop ... MVP Brief v2 sections 3, 4, 5
 *   problem framing ........... MVP Brief v2 section 1
 *   privacy stance ............ MVP Brief v2 section 9
 *   boundaries ................ MVP Brief v2 section 13
 *
 * THE SPLIT TEST. The hero headline has two versions, assigned in middleware
 * and read here from the cookie, so the server renders the right one and
 * nothing flickers. See src/lib/experiments.ts for how a result is read.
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
    type: 'website',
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
      <SiteHeader badge="In development" />

      <main id="main">
        {/* 1. Hero ------------------------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionEyebrow>Relationship intelligence, in development</SectionEyebrow>
              <SectionTitle
                as="h1"
                className="text-4xl sm:text-5xl lg:text-[3.5rem]"
              >
                {hero.title}
              </SectionTitle>
              <Prose>
                <p className="mt-5 text-lg text-ink sm:text-xl">{hero.lead}</p>
                <p className="mt-4 text-base text-muted">
                  Start with the pattern you already have. {TOTAL_QUESTIONS} questions,
                  about two minutes, no account and nothing to download.
                </p>
              </Prose>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedCTA href={QUIZ_HREF} variant={variant} placement="hero">
                  {QUIZ_CTA}
                </TrackedCTA>
                {/* An anchor, not /how-it-works. That page lands in the next
                    pull request, and a button that 404s reads as a broken
                    site rather than an unfinished one. */}
                <CTA href="#how-it-works" tone="secondary">
                  See how it would work
                </CTA>
              </div>
            </div>
            <Figure
              {...PHOTOS.heroCouple}
              ratio="3 / 2"
              priority
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </Section>

        {/* 2. The feeling the page has to name --------------------------- */}
        <Section tone="surface">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Figure
              {...PHOTOS.listening}
              ratio="3 / 2"
              sizes="(max-width: 1024px) 100vw, 640px"
              className="lg:order-last"
            />
            <div>
              <SectionEyebrow>The hard part</SectionEyebrow>
              <SectionTitle>You already know what you feel</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  Knowing it has never been the difficult bit. The difficult bit is
                  the half minute after, when the feeling is loud and the reply is
                  already half out of your mouth.
                </p>
              </Prose>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Point>
                  The same argument comes back, in a shape that is almost impossible
                  to see while you are inside it.
                </Point>
                <Point>
                  A feeling can be completely fair and still produce a reaction that
                  makes things worse.
                </Point>
                <Point>
                  Therapy helps, and it is rarely available at nine on a Tuesday
                  evening when the argument is actually happening.
                </Point>
                <Point>
                  One of you often wants to work on it before the other is ready to
                  take part.
                </Point>
              </ul>
            </div>
          </div>
        </Section>

        {/* 3. Discover your pattern -------------------------------------- */}
        <Section>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionEyebrow>Start here</SectionEyebrow>
              <SectionTitle>See the pattern you fall into</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  A few questions about what happens when the two of you disagree.
                  At the end you get the one thing most likely to change how the
                  next disagreement goes, and why that one.
                </p>
                <p className="mt-4 text-base text-muted">
                  There is no score and no verdict on your relationship. It is a
                  starting point, written so that it is still useful if your partner
                  never reads a word of it.
                </p>
              </Prose>
              <dl className="mt-7 grid gap-4 sm:grid-cols-3">
                <Fact term={`${TOTAL_QUESTIONS} questions`}>Tap to answer, no typing</Fact>
                <Fact term="Two minutes">Finish it on a phone, standing up</Fact>
                <Fact term="No account">Read your result without signing up</Fact>
              </dl>
              <div className="mt-8">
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
            <Figure
              {...PHOTOS.walking}
              ratio="3 / 2"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
        </Section>

        {/* 4. How KooS would work ---------------------------------------- */}
        <Section tone="surface" id="how-it-works">
          <SectionEyebrow>The loop</SectionEyebrow>
          <SectionTitle>How KooS would work</SectionTitle>
          <Prose>
            <p className="mt-5 text-lg">
              Not a chat box you have to know what to ask. A short guided path
              through the moment itself, then back again afterwards to say whether
              it helped.
            </p>
          </Prose>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
          <SectionEyebrow>The difference</SectionEyebrow>
          <SectionTitle>Why not just ask a chatbot?</SectionTitle>
          <Prose>
            <p className="mt-5 text-lg">
              You can, and it will answer well. It will not remember your
              relationship next week, and it will never find out whether what it
              told you helped.
            </p>
          </Prose>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Compare label="General AI">Ask, then answer.</Compare>
            <Compare label="Couples apps">Prompt, activity, connection.</Compare>
            <Compare label="KooS" highlight>
              Experience, understand, choose, act, measure, learn, improve.
            </Compare>
          </div>
          <Prose>
            <p className="mt-6 text-base text-muted">
              Closing that loop is the whole point. Advice nobody ever measures is
              just advice.
            </p>
          </Prose>
        </Section>

        {/* 6. Privacy and trust ------------------------------------------ */}
        <Section tone="surface">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Figure
              {...PHOTOS.older}
              ratio="3 / 2"
              sizes="(max-width: 1024px) 100vw, 640px"
              className="lg:order-last"
            />
            <div>
              <SectionEyebrow>Private by default</SectionEyebrow>
              <SectionTitle>A safe place to work on yourself</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg">
                  Not a window into your relationship for anyone else to look
                  through.
                </p>
              </Prose>
              <ul className="mt-6 grid gap-4">
                <Point>Your account is yours alone. There is no partner view.</Point>
                <Point>
                  You would be able to see everything KooS holds about you, correct
                  it, or delete it.
                </Point>
                <Point>
                  Before anything is kept for the long term, it would ask you first.
                </Point>
                <Point>
                  What you write is never sold, and it is never used to advertise to
                  you.
                </Point>
                <Point>
                  The quiz on this site stores your answers without your name or your
                  email address.{' '}
                  <a className="font-semibold text-accent underline" href="/privacy">
                    Read the privacy notice
                  </a>
                  .
                </Point>
              </ul>
            </div>
          </div>
        </Section>

        {/* 7. What KooS is not ------------------------------------------- */}
        <Section>
          <SectionEyebrow>Boundaries</SectionEyebrow>
          <SectionTitle>What KooS is not</SectionTitle>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
          <div className="mx-auto max-w-3xl text-center">
            <SectionEyebrow>Two people, one journey</SectionEyebrow>
            <SectionTitle>Start with your own pattern</SectionTitle>
            <p className="mx-auto mt-5 max-w-prose text-lg">
              {TOTAL_QUESTIONS} questions, about two minutes, and you can read the
              result without giving us anything. If it is useful, you can keep it.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <TrackedCTA href={QUIZ_HREF} variant={variant} placement="footer-cta">
                {QUIZ_CTA}
              </TrackedCTA>
            </div>
            <p className="mt-4 text-sm text-muted">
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

function Point({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-rose"
      />
      <span className="text-base text-ink">{children}</span>
    </li>
  )
}

/** A number and a word under it. Three of them, in a row on a wide screen. */
function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="rounded-koos border border-line bg-raised p-4">
      <dt className="font-semibold text-ink">{term}</dt>
      <dd className="mt-1 text-sm text-muted">{children}</dd>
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
    <li className="flex gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-on-accent">
        {n}
      </span>
      <div>
        <h3 className="font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-base text-muted">{children}</p>
      </div>
    </li>
  )
}

function Not({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-koos border border-line bg-raised p-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-base text-muted">{children}</p>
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
      className={`rounded-koos border p-5 ${
        highlight ? 'border-accent bg-accent-soft' : 'border-line bg-raised'
      }`}
    >
      <p className="text-sm font-semibold uppercase tracking-eyebrow text-muted">
        {label}
      </p>
      <p className="mt-2 text-base font-medium text-ink">{children}</p>
    </div>
  )
}
