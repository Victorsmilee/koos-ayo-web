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
import { CONTACT_EMAIL, QUIZ_CTA, QUIZ_HREF } from '@/lib/nav'
import { ourStorySchema } from '@/lib/schema'

/**
 * Our story.
 *
 * Why this page exists: KooS should not read as an app somebody decided to
 * build. It came out of a real marriage and a real attempt to handle difficult
 * moments better, and saying so is the strongest claim on this site that does
 * not need a feature behind it.
 *
 * WHAT IS DELIBERATELY NOT HERE
 * The brand voice guide and the honesty rules both bear on this page harder
 * than on any other, because it is the one page written in the first person
 * about a real person who is not the reader.
 *
 *   * No specific argument is described beyond the one the Product Owner told
 *     us himself (the crossover service). Everything else is written at the
 *     level of a PATTERN, in the "one of us would say / the other would hear"
 *     shape, because a pattern is recognisable without being a disclosure and
 *     because inventing an incident in someone's marriage is not ours to do.
 *   * Nothing says KooS repaired this marriage. It did not exist yet.
 *   * Nobody is the problem and nobody is the fixer. Both became defensive,
 *     both had individual work to do. That symmetry is the point of the page.
 *   * "Spouse" is avoided in copy addressed to the reader (voice guide: not
 *     everyone here is married). It appears only where the writer is
 *     describing his own marriage, which is a fact rather than an assumption
 *     about the reader.
 */

export const metadata: Metadata = {
  title: 'Our story',
  alternates: { canonical: '/our-story' },
  description:
    'KooS did not start as a business idea. It started with more than ten ' +
    'years of marriage, a pattern we kept repeating, and a deliberate ' +
    'attempt to handle difficult moments differently.',
  openGraph: {
    title: 'Our story',
    description:
      'KooS did not start as a business idea. It started with more than ten ' +
      'years of marriage and a pattern we kept repeating.',
    url: '/our-story',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our story',
    description:
      'KooS did not start as a business idea. It started with more than ten ' +
      'years of marriage and a pattern we kept repeating.',
  },
}

export default function OurStory() {
  return (
    <>
      <JsonLd data={ourStorySchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="Our story" title="It started with us">
          More than ten years of learning that loving someone and knowing how
          to build a healthy relationship with them are not always the same
          thing.
        </PageIntro>

        {/* The opening, and the one real anecdote ------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow>Where it began</SectionEyebrow>
              <SectionTitle>Ten years, and a service we never got to</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  We have been married for more than ten years. Like most
                  couples, that has meant milestones, laughter, children,
                  and the ordinary work of building a life together.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  It has also meant conversations that turned into arguments,
                  both of us making a point and neither of us listening, and
                  the regular discovery that what one person meant and what the
                  other heard were two different sentences.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  The year we married, in November, we had a heated argument and
                  missed the crossover service. What was it about? Neither of us
                  can remember now. What we do remember is the shape of it: a
                  disagreement had quietly taken over an evening that was
                  supposed to matter, and it was not the only time.
                </p>
              </Prose>
            </div>
            <div className="lg:col-span-6">
              <Figure
                {...PHOTOS.walking}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
          </div>
        </Section>

        {/* The pattern ---------------------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>When it became a pattern</SectionEyebrow>
          <SectionTitle>Said one thing, heard another</SectionTitle>
          <Prose>
            <p className="mt-5 max-w-prose-tight text-lg leading-relaxed text-ink">
              Over time we started recognising the same few moves, over and
              over. None of them is dramatic. That is exactly why they were
              easy to miss.
            </p>
          </Prose>

          <div className="mt-10 grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card md:grid-cols-2">
            <SaidHeard
              said="I just wanted you to tell me beforehand."
              heard="You never do anything right."
            />
            <SaidHeard
              said="Why did you decide that on your own?"
              heard="You are accusing me of something."
            />
            <SaidHeard
              said="Here is what actually happened."
              heard="You are making excuses."
            />
            <SaidHeard
              said="I would like more of your attention."
              heard="You are complaining about me again."
            />
            <SaidHeard
              said="A reply that came hours later."
              heard="You do not care."
            />
            <SaidHeard
              said="Going quiet to avoid another argument."
              heard="You are being ignored."
            />
          </div>

          <Prose>
            <p className="mt-10 max-w-prose-tight text-base leading-relaxed text-muted">
              Once the feelings were running, the thing we started with was
              rarely the thing we were still arguing about. We were defending
              ourselves, reaching for older disagreements, and working out how
              to be right rather than how to be understood.
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              There were also moments when neither of us could say the plain
              version. &ldquo;I need you to listen to me&rdquo; came out as
              frustration. &ldquo;That hurt me&rdquo; came out as anger. And
              often the conversation simply stopped rather than finished. Life
              carried on, the thing underneath stayed where it was, and a few
              weeks later something similar happened and brought all of it back.
            </p>
          </Prose>
        </Section>

        {/* Both defensive -------------------------------------------------- */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:order-last lg:col-span-6">
              <Figure
                {...PHOTOS.reflection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
            <div className="lg:col-span-6">
              <SectionEyebrow>The uncomfortable part</SectionEyebrow>
              <SectionTitle>We were both defensive</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  At some point we had to admit something that neither of us
                  wanted to say out loud: we had both stopped being able to
                  take correction. A concern raised gently still landed as an
                  attack.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  The more defensive we were, the harder an honest conversation
                  became. The more we misread each other, the faster we
                  reacted. And the faster we reacted, the further we drifted
                  from the marriage we both actually wanted. It stopped being a
                  question of who was right. The way we were handling
                  disagreement had become its own problem.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Wanting a better marriage turned out not to be enough. We each
                  had to be willing to look at ourselves first.
                </p>
              </Prose>
            </div>
          </div>
        </Section>

        {/* The turning point ---------------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>What changed</SectionEyebrow>
          <SectionTitle>Ourselves first, then us</SectionTitle>
          <Prose>
            <p className="mt-5 max-w-prose-tight text-lg leading-relaxed text-ink">
              Things began to move when we each stopped auditing the other
              person and started with some harder questions of our own.
            </p>
          </Prose>

          <ul className="mt-8 grid max-w-prose-tight gap-3">
            {[
              'How do I respond when I feel hurt, misunderstood or criticised?',
              'Am I listening to understand, or already drafting my defence?',
              'Do I say what I need, or expect it to be worked out for me?',
              'Can I take correction when it is uncomfortable?',
              'Am I trying to resolve this, or trying to win it?',
            ].map((q) => (
              <li
                key={q}
                className="flex gap-3 rounded-koos border border-line bg-raised p-4 text-[15px] leading-relaxed text-ink"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {q}
              </li>
            ))}
          </ul>

          <Prose>
            <p className="mt-10 max-w-prose-tight text-base leading-relaxed text-muted">
              Then we worked on the marriage on purpose rather than by hope. We
              made specific agreements: when to pause a conversation that was
              getting hot, how to come back to something unresolved instead of
              leaving it, how to raise a concern without turning it into a
              charge, how to say what we expected rather than assume it was
              obvious.
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              We did not become excellent communicators and there was no moment
              where it clicked. It took honesty, repetition and a fair amount of
              getting it wrong again. But we did learn that a disagreement does
              not have to become a battle, and that being understood does not
              have to cost the other person being understood too.
            </p>
          </Prose>
        </Section>

        {/* The question that led to KooS ---------------------------------- */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionEyebrow>The question underneath</SectionEyebrow>
              <SectionTitle>Knowing is not the same as knowing what to do</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  Almost everyone knows that listening, patience and
                  understanding matter. Knowing that does not tell you what to
                  do at nine in the evening when you are upset and the words
                  are not arriving.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  What do you do when you have misread your partner but are
                  already certain you are right? When you want to send a message
                  and you know you are in no state to write it well? When the
                  same disagreement keeps coming back even though you both want
                  it to stop? And what happens afterwards, when nobody asks
                  which part of it actually helped?
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Before any of this was software, it was an intention: slow
                  down in the difficult moment, work out what we were feeling,
                  separate what happened from what we assumed happened, and
                  decide how to respond rather than simply responding.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  In the spring of 2026 that turned into writing it down, first
                  in a journal and then in notes on a laptop: what had happened,
                  what each of us did with it, and which of the things we tried
                  actually changed how an evening went. The product brief came
                  later, and was rewritten several times, out of those notes.
                  That is the order it happened in, and it is the reason KooS
                  exists at all.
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

        {/* Why we are building it ----------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>Why we are building it</SectionEyebrow>
          <SectionTitle>A practice, not a verdict</SectionTitle>
          <Prose>
            <p className="mt-5 max-w-prose-tight text-lg leading-relaxed text-ink">
              KooS is being built to help one person make sense of a difficult
              moment and practise a different response to it. Not to settle who
              was right.
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              It is designed to support pausing before reacting, naming what you
              are feeling and why, separating what happened from what you
              assumed, considering a reading other than your own, saying what
              you need more plainly, choosing your response, and then looking
              back at how it went.
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              It is not there to judge a partner, to monitor anyone, or to
              stand in for professional support. And you do not need your
              partner to take part before you can start on your own side of it.
            </p>
          </Prose>
        </Section>

        {/* The belief ------------------------------------------------------ */}
        <Section>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:order-last lg:col-span-6">
              <Figure
                {...PHOTOS.reconnection}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            </div>
            <div className="lg:col-span-6">
              <SectionEyebrow>What we still hold to</SectionEyebrow>
              <SectionTitle>Relationships are not built by avoiding disagreement</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  A feeling deserves to be understood. Two readings of the same
                  evening can both exist without one person being the villain.
                  Taking responsibility for your own part is not the same as
                  accepting blame for all of it.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  Our marriage taught us that relationships are not built by
                  avoiding every disagreement. They are built by learning how to
                  get through the difficult moments, repair what got damaged,
                  and keep going. That is the thinking behind KooS.
                </p>
                <p className="mt-6 border-t border-line pt-6 text-base leading-relaxed text-muted">
                  Are we perfect? Not yet. We are still learning, growing and
                  improving. But we are in a much better place, because we
                  became more intentional about how we build communication in
                  our marriage. And with KooS, we believe there is even more
                  room for us to grow, understand each other better, and build
                  an even stronger relationship together.
                </p>
              </Prose>
            </div>
          </div>
        </Section>

        {/* Your story ------------------------------------------------------ */}
        <Section tone="surface">
          <SectionEyebrow>Your story</SectionEyebrow>
          <SectionTitle>We would like to hear yours</SectionTitle>
          <Prose>
            <p className="mt-5 max-w-prose-tight text-lg leading-relaxed text-ink">
              If any of this is familiar, we would genuinely like to hear about
              it. Write to us at{' '}
              <a
                className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              We are not publishing anyone else&rsquo;s story on this site yet,
              and we will not until we can do it properly: nothing shared with
              us gets published without the person asking for that in writing,
              and a story about a relationship is never only about the person
              telling it. Until that is built, a private email is the honest
              version.
            </p>
            <p className="mt-4 max-w-prose-tight text-base leading-relaxed text-muted">
              If you would rather answer questions than write prose, the{' '}
              <Link
                className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                href="/research"
              >
                research study
              </Link>{' '}
              is where most of what we are learning comes from.
            </p>
          </Prose>
          <div className="mt-9">
            <CTA href={QUIZ_HREF}>{QUIZ_CTA}</CTA>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

/**
 * One pattern: what was said, and what landed.
 *
 * Written as a pair rather than a paragraph because the gap between the two
 * lines IS the point, and a reader recognises it faster than they would read
 * an explanation of it.
 */
function SaidHeard({ said, heard }: { said: string; heard: string }) {
  return (
    <div className="bg-raised p-7 sm:p-8">
      <p className="text-xs font-semibold tracking-eyebrow text-muted">
        One of us said
      </p>
      <p className="mt-2 font-serif text-lg font-medium leading-snug text-ink">
        &ldquo;{said}&rdquo;
      </p>
      <p className="mt-5 text-xs font-semibold tracking-eyebrow text-accent">
        The other heard
      </p>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">
        &ldquo;{heard}&rdquo;
      </p>
    </div>
  )
}
