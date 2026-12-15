import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import { ButtonArrow, ctaClass } from '@/components/ui/button'
import { PageIntro, Prose, Section } from '@/components/ui/section'
import { CONTACT_EMAIL } from '@/lib/nav'
import {
  OPERATOR_ADDRESS,
  OPERATOR_COUNTRY,
  OPERATOR_NAME,
} from '@/lib/operator'
import { contactPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Contact.
 *
 * Deliberately no third-party form handler: personal messages go directly to
 * the named address in the privacy notice.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/contact')

  return {
    title: ui.meta.contact.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.contact.description,
    openGraph: {
      title: ui.meta.contact.title,
      description: ui.meta.contact.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.contact.title,
      description: ui.meta.contact.description,
    },
  }
}

export default async function Contact() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.contact.eyebrow}
          title={pages.contact.heading}
        >
          {pages.contact.intro}
        </PageIntro>

        {locale !== 'en' && (
          <div className="mx-auto max-w-content px-4 pt-6 sm:px-6 lg:px-10">
            <p className="rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.common.languageNoteEnglishOriginal}
            </p>
          </div>
        )}

        <Section className="pt-10 sm:pt-14 lg:pt-16">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <a
                className={ctaClass('primary')}
                href={`mailto:${CONTACT_EMAIL}`}
              >
                <span>{CONTACT_EMAIL}</span>
                <ButtonArrow />
              </a>
              <Prose>
                <p className="mt-6 text-base leading-relaxed text-muted">
                  We read what arrives. We do not promise a response time,
                  because there is nobody rostered to keep that promise yet and
                  a promise like that is easy to make and awkward to break.
                </p>
              </Prose>

              <h2 className="mt-12 font-serif text-2xl font-medium leading-tight text-ink">
                What to use it for
              </h2>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                <Use title="A privacy request">
                  Asking for a copy of your data, a correction, or deletion.
                  The{' '}
                  <Link
                    className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                    href={localePath(locale, '/privacy')}
                  >
                    privacy notice
                  </Link>{' '}
                  says what we are required to do and how long we have.
                </Use>
                <Use title="Something about the research">
                  A question about the study, how it was run, or the published
                  results.
                </Use>
                <Use title="Something we got wrong">
                  A claim on this site that reads as more than it should, a
                  broken page, or copy that does not sit right. Those are worth
                  hearing about.
                </Use>
                <Use title="Working together">
                  Press, partnerships, licensed therapists interested in our{' '}
                  <Link
                    className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                    href={localePath(locale, '/therapists')}
                  >
                    upcoming therapist directory
                  </Link>
                  , or anything about the company.
                </Use>
              </ul>
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-koos-lg border border-line bg-surface p-7 shadow-koos-card">
                <h2 className="font-serif text-2xl font-medium leading-tight text-ink">
                  The company
                </h2>
                <address className="mt-4 not-italic text-base leading-relaxed text-ink">
                  <span className="font-semibold">{OPERATOR_NAME}</span>
                  <br />
                  {OPERATOR_ADDRESS}
                  <br />
                  {OPERATOR_COUNTRY}
                </address>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  The same company is named as the data controller in the
                  privacy notice and in our record of processing. If you ever
                  see a different name on something that claims to be KooS, it
                  is not us.
                </p>
              </div>

              <div className="rounded-koos-lg border border-line bg-surface p-7 shadow-koos-card">
                <h2 className="font-serif text-2xl font-medium leading-tight text-ink">
                  If you are not safe
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  This address is not monitored for emergencies and KooS is not
                  an emergency service. If you are in immediate danger, contact
                  your local emergency number or visit our{' '}
                  <Link
                    className="font-semibold text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                    href={localePath(locale, '/safety')}
                  >
                    safety and support page
                  </Link>{' '}
                  for free international helplines.
                </p>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}

function Use({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="py-5">
      <h3 className="text-base font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{children}</p>
    </li>
  )
}
