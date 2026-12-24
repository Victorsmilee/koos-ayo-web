import type { Metadata } from 'next'
import Link from 'next/link'
import Eyebrow from '@/components/eyebrow'
import PageEvent from '@/components/page-event'
import SiteHeader from '@/components/site-header'
import { CONTACT_EMAIL, RETENTION_PERIOD } from '@/lib/questions'
import {
  IP_NOTICE,
  OPERATOR_ADDRESS,
  OPERATOR_COUNTRY,
  OPERATOR_NAME,
} from '@/lib/operator'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * GDPR privacy notice for the research survey (INF-57) and the pattern check.
 *
 * STATUS (27 Oct 2026):
 *   [x] RETENTION_PERIOD  - 24 months (questions.ts)
 *   [x] CONTACT_EMAIL     - hello@koos-ayo.com (questions.ts)
 *   [x] Country           - Estonia
 *   [x] Controller        - Eben EIO Global OU, registered (PO, 27 Oct 2026)
 *   [x] Address           - Paldiski mnt 227c, 13520 Tallinn
 *
 * Every blank in this notice is now filled and INF-103 is closed: the company
 * is registered, so the controller is the company rather than a natural person.
 * The one thing still outstanding before the link is shared is the legal review
 * (INF-67).
 *
 * This block must keep matching docs/gdpr/ropa.md section 1 in the PRIVATE repo
 * Victorsmilee/koos-ayo. A regulator compares the published notice against that
 * record, so the two change in the same pass, never separately.
 *
 * HISTORY. From 22 Oct to 27 Oct 2026 the controller named here was Victor
 * Ibrahim, a natural person, because the company was not yet registered and
 * "a company we are about to form" is not an identifiable person or entity.
 * Registration completed, so on 27 Oct 2026 the controller became Eben EIO
 * Global OU. GDPR treats that as a CHANGE OF CONTROLLER, not a correction:
 * ropa.md section 10a carries the date and says which responses belong to
 * which controller.
 *
 * Still needs review by someone legally qualified (INF-67) before the link is
 * shared.
 *
 * LANGUAGES (14 Dec 2026). The page chrome is translated; the notice itself is
 * served in English in every locale, and non-English editions carry a band
 * saying so. Whether a notice must be translated to be "clear and plain" under
 * Article 12(1) for the language the site was read in is an open legal
 * question, and it belongs to INF-67 rather than to this file.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/privacy')

  return {
    title: ui.meta.privacy.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.privacy.description,
    robots: { index: false, follow: false },
  }
}

export default async function PrivacyPage() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)

  return (
    <>
      <PageEvent type="privacy" />
      <SiteHeader />
      <main id="main" className="px-4 py-10 sm:px-6 sm:py-14">
      <article className="mx-auto max-w-2xl">
        <Eyebrow>{pages.legal.privacyEyebrow}</Eyebrow>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
          {pages.legal.privacyHeading}
        </h1>
        <p className="mt-3 text-base text-muted">
          This page covers two different things we do on this site. They are
          kept apart here because they are kept apart in the database.
        </p>

        {locale !== 'en' && (
          <p className="mt-5 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
            {pages.legal.legalEnglishNotice}
          </p>
        )}

        <div className="mt-6 rounded-koos border border-line bg-surface p-5 text-base">
          <p className="text-ink">
            <strong className="font-semibold">The AYO Relationship Study</strong>,
            the research survey. Everything from here down to{' '}
            <em>Changes</em> is about the survey, and nothing else.
          </p>
          <p className="mt-3 text-ink">
            <strong className="font-semibold">Your pattern</strong>, the quiz.
            That has its own section at the end of this page.
          </p>
          <p className="mt-3 text-muted">
            Survey answers and quiz answers are stored in separate tables with
            nothing joining them. Taking one tells us nothing about the other.
          </p>
        </div>

        <Block title="Who is responsible for your data">
          <p>
            The data controller is <Todo>{OPERATOR_NAME}</Todo>, registered in{' '}
            {OPERATOR_COUNTRY}, at <Todo>{OPERATOR_ADDRESS}</Todo>.
          </p>
          <p className="mt-3">
            If you have any question about your data, or want to exercise any of the
            rights below, contact us at{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-accent underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>
            . We answer within one month.
          </p>
        </Block>

        <Block title="Who operates KooS">
          <p>
            KOOS-AYO is developed and operated by {OPERATOR_NAME}. {IP_NOTICE}
          </p>
        </Block>

        <Block title="What we collect">
          <p>We collect two separate things, and we keep them apart on purpose.</p>
          <ol className="mt-4 space-y-4">
            <li>
              <strong className="font-semibold">Your survey answers.</strong> These are
              anonymous. We do not ask for your name and we ask you not to include
              identifying details about yourself, your partner or anyone else. We do not
              record your IP address or your browser details, and the survey page runs no
              analytics and no third-party scripts of any kind.
            </li>
            <li>
              <strong className="font-semibold">
                Your email address, only if you choose to give it.
              </strong>{' '}
              This is stored in a completely separate table with no identifier, no
              timestamp and no link of any kind back to your answers. We cannot match
              your email to what you answered, and neither can anyone else.
            </li>
          </ol>
        </Block>

        <Block title="Partial answers">
          <p>
            If you start the survey and stop partway through, the answers you already
            gave are kept. Knowing where people stop tells us which questions are too
            long or too uncomfortable, which is genuinely useful to this research. You
            consent to this at the first question, before anything at all is stored.
          </p>
        </Block>

        <Block title="Questions about faith or religion">
          <p>
            One question asks how important faith or religion is in how you approach your
            relationship. Under the GDPR this is{' '}
            <strong className="font-semibold">special-category data</strong> (Article 9),
            which needs a higher standard of consent than ordinary answers.
          </p>
          <p className="mt-3">
            That question is optional. You can skip it, or select &ldquo;Prefer not to
            say&rdquo;. If you do answer it, you are giving your explicit consent for us
            to process that answer for this research only, under Article 9(2)(a).
          </p>
        </Block>

        <Block title="Why we are allowed to use it">
          <p>
            Our lawful basis is your <strong className="font-semibold">consent</strong>{' '}
            (Article 6(1)(a)), and for the faith question, your{' '}
            <strong className="font-semibold">explicit consent</strong> (Article
            9(2)(a)). You give that consent at the first question, and you are free not
            to.
          </p>
        </Block>

        <Block title="What we use it for">
          <p>
            Only to decide what to build, and what not to build. We use the answers to
            understand what people actually experience in relationships and what support
            would genuinely help. We do not sell this data, we do not share it for
            advertising, and we do not use it to train any public AI model.
          </p>
          <p className="mt-3">
            We may publish <strong className="font-semibold">anonymous summary
            statistics</strong> from this research: counts and percentages across all
            respondents. Those summaries never include your individual answers, anything
            you typed in your own words, or the question about faith. They are published
            only after the survey closes.
          </p>
        </Block>

        <Block title="How long we keep it">
          <p>
            Survey answers are kept for <strong className="font-semibold">
              {RETENTION_PERIOD}
            </strong>{' '}
            from the date you submit them, and then deleted. Email addresses are deleted as soon as the
            follow-up research they were given for is finished, or sooner if you ask.
          </p>
        </Block>

        <Block title="Who else can see it">
          <p>
            Only the KooS research team. Published summaries are aggregates. No one
            outside the team sees an individual response. Two service providers process
            data on our behalf, and neither uses it for their own purposes:
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <strong className="font-semibold">Vercel Inc.</strong> (United States):
              runs the website. The code that handles your answers executes in
              Frankfurt, Germany.
            </li>
            <li>
              <strong className="font-semibold">Supabase</strong>: hosts the database, in
              the European Union.
            </li>
          </ul>
          <p className="mt-3">
            Your answers are <strong className="font-semibold">stored</strong> in the
            European Union. Vercel is an American company, so although your answers are
            handled in Frankfurt and stored in the EU, it is possible for them to be
            accessed from outside the EU. That is covered by standard contractual
            clauses, the safeguard European law provides for this.
          </p>
        </Block>

        <Block title="Your rights">
          <p>
            You have the right to access your data, correct it, have it deleted, restrict
            or object to how it is used, receive a copy of it, and withdraw consent at any
            time. You can also complain to your national data protection authority.
          </p>
          <p className="mt-3">
            <strong className="font-semibold">
              One important limit, stated honestly.
            </strong>{' '}
            Because your survey answers are genuinely anonymous, we have no way to find
            which response was yours. That means we cannot retrieve, correct or delete an
            individual set of answers once submitted, not for you, and not for anyone
            else who might ask. We consider that a protection rather than a limitation,
            but you should know it before you take part.
          </p>
          <p className="mt-3">
            Your email address is different: it is personal data, we can find it, and we
            will delete it on request. Email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-accent underline underline-offset-4"
            >
              {CONTACT_EMAIL}
            </a>{' '}
            and we will remove it within one month.
          </p>
        </Block>

        <Block title="Cookies">
          <p>
            The survey sets one cookie, and no other. It holds a random identifier so
            that your answers are saved as you move between sections, and it expires
            after four hours. It is strictly necessary for the survey to work, it
            contains nothing about you, and it is not used for tracking or advertising.
          </p>
          <p className="mt-3">
            Elsewhere on this site there are two more, and until 23 December 2026 this
            paragraph wrongly said there were none.{' '}
            <strong className="font-semibold">koos-quiz</strong> keeps your quiz answers
            together across a refresh, for 30 days.{' '}
            <strong className="font-semibold">koos-lang</strong> remembers a language you
            chose, for a year, and is only set if you choose one. Neither is used for
            advertising or shared with anyone, and the survey never sets either.
          </p>
          <p className="mt-3">
            Until 24 December 2026 there was a third,{' '}
            <strong className="font-semibold">koos-exp</strong>, which remembered which
            of two versions of the home page you were shown. It is no longer set. If
            your browser still holds it, the site removes it the next time you open a
            page here other than the survey.
          </p>
        </Block>

        {/*
          The quiz is a SECOND processing activity, and it is written as one.
          Different purpose, different basis, different retention, different
          table. Folding it into the survey's sections above would make both
          descriptions vague, and the survey's promise of anonymity is the
          thing that would quietly stop being true.
        */}
        <Block title="The quiz: Your pattern">
          <p>
            Everything above is about the research survey. This section is
            about the quiz at{' '}
            <Link
              href={localePath(locale, '/your-pattern')}
              className="text-accent underline underline-offset-4"
            >
              /your-pattern
            </Link>
            , which is a different thing with different rules.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">What we collect.</strong>{' '}
            The options you choose, and which question you stopped at. No name,
            no email address, no IP address, no device information, and nothing
            you type, because there is nothing to type: every answer is one of
            the options shown.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">
              Why we are allowed to hold it.
            </strong>{' '}
            Your consent, under Article 6(1)(a). You give it by starting the
            quiz, after reading what is on that first screen, and nothing is
            stored before you do. You can withdraw it at any time by asking us
            to delete your answers.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">What we use it for.</strong>{' '}
            To show you where to start, and, if you create an account, to shape
            what KooS does on your first day rather than starting you from
            nothing. We also ask one of the questions again later, so you can
            see whether it has changed. We do not use it for advertising, we do
            not build a profile for advertising, and we do not sell it.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">
              The quiz does not ask about faith.
            </strong>{' '}
            The survey does, and that is special category data under Article 9,
            which is why the survey asks for your explicit consent first and
            why that question is optional. The quiz asks nothing in that
            category at all. If KooS ever offers guidance shaped by faith, it
            will be a setting you turn on inside your account, with its own
            consent, and never a question on a public page.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">
              If you create an account.
            </strong>{' '}
            The link from your result carries a random reference to your
            answers, so they can be attached to the account you make. That
            reference is just a number pointing at one set of answers: it
            contains nothing about you, and it can only be used once. If you do
            not create an account, nothing is ever attached to anything.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">How long we keep it.</strong>{' '}
            If you create an account, for as long as that account exists. If you
            do not, <Todo>12 months</Todo> from the day you took it, after
            which it is deleted.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">Cookies.</strong> One
            cookie, holding a random identifier, so that a refresh does not lose
            your answers. It contains nothing about you and is not used for
            tracking or advertising. There are no advertising pixels on the quiz
            page. We do count that the quiz was started, finished or left, and
            the question number reached, as described under{' '}
            <em>Measuring how the site is used</em>; never an answer. Until 23
            December 2026 this paragraph said the quiz page had no analytics,
            which was not true.
          </p>

          <p className="mt-4">
            <strong className="font-semibold text-ink">Your rights.</strong>{' '}
            Unlike the survey, quiz answers can actually be found, because the
            cookie in your browser points at them. Write to{' '}
            <a
              href="mailto:hello@koos-ayo.com"
              className="text-accent underline underline-offset-4"
            >
              hello@koos-ayo.com
            </a>{' '}
            from the same browser session, or tell us roughly when you took it,
            and we will find it, send it to you, or delete it.
          </p>
        </Block>

        <Block title="Measuring how the site is used">
          <p>
            Everywhere except the research survey, we count page views and a
            short list of actions: a button clicked, the quiz started, the quiz
            finished, the point someone stopped. It tells us which parts of the
            site work and which are confusing.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-ink">
              It never includes an answer.
            </strong>{' '}
            Not which option you chose, not the result you were shown, not your
            email address. The furthest it goes is a question number, so we can
            see that people tend to stop at question seven. That says nothing
            about you.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-ink">
              No cookie for the counting, and no new company.
            </strong>{' '}
            It is provided by Vercel, who already run this site and are already
            named below. There is no advertising network, no tracking pixel and
            nothing shared with anyone else.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-ink">
              The research survey is excluded entirely.
            </strong>{' '}
            Its own section above says it carries one strictly necessary cookie
            and no analytics, and that is still true.
          </p>
          <p className="mt-3">
            We also show some visitors a different version of the home page, to
            learn which wording helps people more. Nothing is stored on your
            device for this: each time the home page opens it picks one of the
            two, so you may see either. The only thing recorded is which version
            you saw, one of two letters. It travels with the link into the quiz,
            and if you take the quiz it is saved with your answers so we can tell
            which wording led to more people finishing. The questions, the result
            and this notice are never varied.
          </p>
        </Block>

        <Block title="Changes">
          <p>
            If we change this notice we will update this page. The research survey itself
            will not be reused for a different purpose than the one described here.
          </p>
          <p className="mt-3">
            <strong className="font-semibold text-ink">27 October 2026.</strong> The data
            controller changed from Victor Ibrahim, a natural person, to {OPERATOR_NAME},
            on completion of the company&rsquo;s registration in {OPERATOR_COUNTRY}.
            Nothing else about how your answers are handled changed.
          </p>
        </Block>

        <p className="mt-12 rounded-koos border border-line bg-surface p-4 text-sm text-muted">
          KooS is not a crisis service. If anything in the survey raised concerns about
          your safety or wellbeing, please contact your local emergency services or a
          support service in your country.
        </p>
      </article>
      </main>
    </>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-0 text-base text-ink">{children}</div>
    </section>
  )
}

/** Visible, unmissable marker for a value that must be filled before launch. */
/**
 * Highlights a value only while it is still unresolved.
 *
 * It used to highlight unconditionally, which meant a value that had been filled
 * in went on looking like a draft - and made the highlight useless as a signal,
 * because everything carried it. Now the marker decides: a string still holding
 * [TEAM TO CONFIRM is highlighted, anything else renders as normal prose. So
 * resolving a blank is a one-line change and the notice stops advertising it.
 */
function Todo({ children }: { children: React.ReactNode }) {
  const unresolved =
    typeof children !== 'string' || children.includes('[TEAM TO CONFIRM')
  if (!unresolved) return <>{children}</>
  return (
    <mark className="rounded bg-accent-soft px-1 font-semibold text-ink">{children}</mark>
  )
}
