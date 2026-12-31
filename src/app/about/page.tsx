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
import { QUIZ_HREF } from '@/lib/nav'
import { OPERATOR_ADDRESS, OPERATOR_COUNTRY, OPERATOR_NAME } from '@/lib/operator'
import { aboutPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * About KooS.
 *
 * Company details come from lib/operator.ts so footer, About, and privacy
 * notice always carry the exact same legal entity.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/about')

  return {
    title: ui.meta.about.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.about.description,
    openGraph: {
      title: ui.meta.about.title,
      description: ui.meta.about.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.about.title,
      description: ui.meta.about.description,
    },
  }
}

export default async function About() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={aboutPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow={pages.about.eyebrow} title={pages.about.heading}>
          {pages.about.intro}
        </PageIntro>

        {locale !== 'en' && (
          <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-10">
            <p className="rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.common.languageNoteEnglishOriginal}
            </p>
          </div>
        )}

        {/* Why ----------------------------------------------------------- */}
        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <Split
            media={
              <Figure
                {...PHOTOS.walking}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>Why we started</SectionEyebrow>
            <SectionTitle>The gap is not knowledge</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                There is no shortage of good relationship advice. There is a
                shortage of help at nine on a Tuesday evening, in the half
                minute between feeling something and doing something about it.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Therapy is valuable and most people cannot reach it in that
                half minute. A general chatbot will answer well and will not
                remember your relationship next week, or ever find out whether
                what it told you helped. KooS is being built for that gap and
                nothing wider.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                We know that gap because we spent years in it. More than ten
                years of marriage, a pattern we kept repeating, and a
                deliberate attempt to handle the difficult moments
                differently came first; the software came afterwards.{' '}
                <Link
                  className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                  href={localePath(locale, '/our-story')}
                >
                  Our story
                </Link>{' '}
                is the longer version.
              </p>
            </Prose>
          </Split>
        </Section>

        {/* Mission --------------------------------------------------------- */}
        {/*
          [PROPOSED] The mission wording below is the Product Owner's own, given
          11 Dec 2026, and broadens the stated audience from couples to couples
          AND people working on this alone. The solo path through the quiz
          already exists, so the product is not being widened here, only
          described accurately. It still needs recording in the decision log in
          the private repository before it counts as baseline.
        */}
        <Section>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <SectionEyebrow>Our mission</SectionEyebrow>
              <SectionTitle>Two people, one mission</SectionTitle>
              <Prose>
                <p className="mt-5 text-lg leading-relaxed text-ink">
                  KooS is built by two people who have been married for more
                  than ten years and want the same thing: to help people
                  anywhere build a lasting, loving relationship, together, with
                  joy, by communicating better in the moments that are hardest
                  to communicate in.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  That includes people who are not in a relationship right now.
                  The patterns someone brings into their next relationship are
                  formed before it starts, and they are easier to work on when
                  nothing is on fire. The quiz already has a path for one person
                  on their own, and it is not an afterthought: it is the same
                  work, done earlier.
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  It is one mission rather than two because the skill is the
                  same either way. Noticing what you are feeling, separating it
                  from what you assume, and choosing a response is useful in a
                  ten year marriage and useful before a first date.
                </p>
              </Prose>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-koos-lg border border-line bg-raised p-7 shadow-koos-card sm:p-8">
                <SectionEyebrow>The name</SectionEyebrow>
                <h3 className="mt-3 font-serif text-xl font-medium leading-tight text-ink">
                  Two languages, one idea
                </h3>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="font-serif text-lg font-medium italic text-ink">
                      koos
                    </dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                      Estonian for <em>together</em>. The company is registered
                      in Estonia and the study is run from there.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-serif text-lg font-medium italic text-ink">
                      ayo
                    </dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-muted">
                      Yoruba for <em>joy</em>, from Nigeria.
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-line pt-5 text-[15px] leading-relaxed text-muted">
                  Put together: together, with joy. Two languages from two
                  places, which is also a fair description of the marriage this
                  came out of.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Beliefs -------------------------------------------------------- */}
        <Section tone="surface">
          <SectionEyebrow>What we hold to</SectionEyebrow>
          <SectionTitle>Four things that decide what goes in</SectionTitle>
          <div className="mt-10 grid gap-px overflow-hidden rounded-koos-lg border border-line bg-line shadow-koos-card md:grid-cols-2">
            <Belief n="01" title="You are the only person you can change">
              Everything is written for one person working on their own side of
              it. Nothing here is for getting someone else to behave
              differently, and nothing would be built to help with that.
            </Belief>
            <Belief n="02" title="Private means private">
              No partner view, no shared feed, no way for anyone else to read
              what you wrote. Relationship content is the most sensitive thing
              a person can type into a website, and it is treated that way.
            </Belief>
            <Belief n="03" title="Measure it or do not claim it">
              The point of asking whether something helped is that we find out
              when it did not. A product that never asks can never be wrong,
              which is a comfortable place for us and a useless one for you.
            </Belief>
            <Belief n="04" title="Evidence before features">
              What gets built first is being decided by what people tell us they
              need. That is slower than building the interesting thing first,
              and it is the reason the survey exists.
            </Belief>
          </div>
        </Section>

        {/* Who ------------------------------------------------------------ */}
        <Section>
          <Split
            media={
              <Figure
                {...PHOTOS.older}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>Who is behind it</SectionEyebrow>
            <SectionTitle>{OPERATOR_NAME}</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                KooS is developed and operated by {OPERATOR_NAME}, registered
                in {OPERATOR_COUNTRY} at {OPERATOR_ADDRESS}.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                The same company is the data controller for the research
                study, which means the name on this page, the name in the{' '}
                <Link
                  className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                  href={localePath(locale, '/privacy')}
                >
                  privacy notice
                </Link>{' '}
                and the name in our record of processing are deliberately the
                same name. A small thing that is easy to get wrong and
                unpleasant to explain afterwards.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                The site runs in Frankfurt and the database is in the European
                Union.
              </p>
            </Prose>
          </Split>
        </Section>

        {/* Status --------------------------------------------------------- */}
        <Section tone="surface">
          <Split
            media={
              <Figure
                {...PHOTOS.familyBreakfast}
                ratio="3 / 2"
                sizes="(max-width: 1024px) 100vw, 620px"
              />
            }
          >
            <SectionEyebrow>Where this is</SectionEyebrow>
            <SectionTitle>Free to test, in the open</SectionTitle>
            <Prose>
              <p className="mt-5 text-lg leading-relaxed text-ink">
                The KooS app is free to test during early access, open to
                anyone at app.koos-ayo.com. What this website carries itself
                is the quiz and the research. Everything described here as
                planned for later is exactly that, and we would rather say so
                than let a well written page imply otherwise.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                If you want to see where it is going, the{' '}
                <Link
                  className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                  href={localePath(locale, '/research')}
                >
                  research page
                </Link>{' '}
                explains what we have been asking people and why.
              </p>
            </Prose>
            <div className="mt-9">
              <CTA href={localePath(locale, QUIZ_HREF)}>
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

function Belief({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="bg-raised p-7 sm:p-8">
      <span className="text-xs font-semibold tracking-eyebrow text-accent tabular-nums">
        {n}
      </span>
      <h3 className="mt-3 font-serif text-xl font-medium leading-tight text-ink">
        {title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{children}</p>
    </div>
  )
}
