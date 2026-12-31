import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import { PageIntro, Section } from '@/components/ui/section'
import { CONTACT_EMAIL } from '@/lib/nav'
import {
  IP_NOTICE,
  OPERATOR_ADDRESS,
  OPERATOR_COUNTRY,
  OPERATOR_NAME,
} from '@/lib/operator'
import { termsPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Terms of use, version 1.
 *
 * Governing law is Estonia because that is where the company is registered.
 */

const VERSION = 'Version 1'
const EFFECTIVE = '9 December 2026'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/terms')

  return {
    title: ui.meta.terms.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.terms.description,
    openGraph: {
      title: ui.meta.terms.title,
      description: ui.meta.terms.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.terms.title,
      description: ui.meta.terms.description,
    },
  }
}

export default async function Terms() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={termsPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={`${pages.legal.termsEyebrow} · ${VERSION}, ${EFFECTIVE}`}
          title={pages.legal.termsHeading}
        >
          These terms apply to this website, koos-ayo.com. They are written to
          be read, so they are shorter and plainer than most. Where they are
          plain they are still the terms.
        </PageIntro>

        {locale !== 'en' && (
          <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-10">
            <p className="rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.legal.legalEnglishNotice}
            </p>
          </div>
        )}

        <Section className="pt-4 sm:pt-6 lg:pt-8">
          <article className="max-w-prose">
            <Clause n="1" title="Who we are">
              <p>
                This website is operated by {OPERATOR_NAME}, a company
                registered in {OPERATOR_COUNTRY} at {OPERATOR_ADDRESS}. In
                these terms, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean that
                company. You can reach us at{' '}
                <Mail />.
              </p>
            </Clause>

            <Clause n="2" title="What this site is">
              <p>
                This site is an information site with two interactive parts: a
                short quiz about how you handle disagreement, and a research
                survey. There is no account to create here and nothing to buy.
              </p>
              <p>
                The KooS app itself is free to test during early access, open
                to anyone at app.koos-ayo.com with no payment card required.
                Anything on this site described as planned for later has not
                been built, and nothing here is an offer to supply it.
              </p>
            </Clause>

            <Clause n="3" title="This is not professional advice">
              <p>
                KooS is not therapy, counselling, medical care or legal advice,
                and it is not a substitute for any of them. Nothing on this
                site is a diagnosis of you or of anybody else, and nothing here
                should be relied on as a clinical judgement.
              </p>
              <p>
                We do not guarantee any outcome in your relationship. If you
                are in immediate danger, contact your local emergency number or
                visit our{' '}
                <Link
                  className="font-semibold text-accent underline"
                  href={localePath(locale, '/safety')}
                >
                  safety and support page
                </Link>{' '}
                for free international helplines.
              </p>
            </Clause>

            <Clause n="4" title="The quiz">
              <p>
                The quiz is a starting point for reflection. It is not a
                clinical instrument, it is not validated, and its result is a
                suggestion rather than an assessment of you or your
                relationship.
              </p>
              <p>
                Your quiz answers are stored without your name or your email
                address. What is stored and for how long is set out in the{' '}
                <Link
                  className="font-semibold text-accent underline"
                  href={localePath(locale, '/privacy')}
                >
                  privacy notice
                </Link>
                .
              </p>
            </Clause>

            <Clause n="5" title="The research survey">
              <p>
                Taking part in the survey is voluntary and you can stop at any
                point. It is anonymous, and you are asked not to include
                details that identify you or anybody else. We may publish
                anonymous summary statistics across all respondents. We never
                publish an individual response.
              </p>
            </Clause>

            <Clause n="6" title="How you may use this site">
              <p>Please use it as intended. In particular, do not:</p>
              <ul>
                <li>
                  submit answers on behalf of somebody else, or submit content
                  about an identifiable person without a good reason to;
                </li>
                <li>
                  attempt to break, overload, scrape at scale, or gain
                  unauthorised access to the site or the data behind it;
                </li>
                <li>
                  submit content that is unlawful, or that is intended to
                  harass or threaten anybody;
                </li>
                <li>
                  present the site, or anything taken from it, as your own or
                  as coming from somebody else.
                </li>
              </ul>
              <p>
                We may restrict access where one of these is happening. Given
                what this site is for, we would rather say that plainly than
                bury it.
              </p>
            </Clause>

            <Clause n="7" title="Our content">
              <p>{IP_NOTICE}</p>
              <p>
                You may read, link to and quote short extracts with
                attribution. You may not copy the site, or a substantial part
                of it, for your own product.
              </p>
            </Clause>

            <Clause n="8" title="Availability">
              <p>
                This site is provided as it is. We do not promise it will
                always be available, free of errors, or unchanged. We are
                actively building it, so pages will appear, change and
                disappear.
              </p>
            </Clause>

            <Clause n="9" title="Our responsibility to you">
              <p>
                We take responsibility for the things the law does not allow us
                to exclude, including death or personal injury caused by our
                negligence, and fraud.
              </p>
              <p>
                Beyond that, and to the extent the law allows, we are not
                liable for losses that were not reasonably foreseeable, or for
                any decision you take in your relationship after reading
                something on this site. The decisions in your relationship are
                yours.
              </p>
              <p>
                Nothing in these terms affects your rights as a consumer under
                the law of the country you live in.
              </p>
            </Clause>

            <Clause n="10" title="Changes to these terms">
              <p>
                We may update these terms. The version and date at the top of
                this page say which version you are reading. Continuing to use
                the site after a change means the current version applies.
              </p>
            </Clause>

            <Clause n="11" title="Law and courts">
              <p>
                These terms are governed by the law of {OPERATOR_COUNTRY}, and
                the courts of {OPERATOR_COUNTRY} have jurisdiction. If you are
                a consumer resident elsewhere in the European Union, you keep
                the protection of the mandatory law of your own country and may
                bring proceedings there.
              </p>
            </Clause>

            <Clause n="12" title="Getting in touch">
              <p>
                Questions about these terms, or anything else, go to <Mail />.
                Privacy requests go to the same address and are handled as set
                out in the{' '}
                <Link
                  className="font-semibold text-accent underline"
                  href={localePath(locale, '/privacy')}
                >
                  privacy notice
                </Link>
                .
              </p>
            </Clause>

            <p className="mt-12 border-t border-line pt-6 text-sm text-muted">
              {VERSION}, effective {EFFECTIVE}. Operated by {OPERATOR_NAME},
              {' '}
              {OPERATOR_ADDRESS}, {OPERATOR_COUNTRY}.
            </p>
          </article>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function Mail() {
  return (
    <a
      className="font-semibold text-accent underline"
      href={`mailto:${CONTACT_EMAIL}`}
    >
      {CONTACT_EMAIL}
    </a>
  )
}

function Clause({
  n,
  title,
  children,
}: {
  n: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="font-serif text-2xl leading-tight">
        <span className="mr-2 text-muted">{n}.</span>
        {title}
      </h2>
      <div className="mt-3 space-y-3 text-base text-ink [&_li]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  )
}
