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

/**
 * Contact.
 *
 * Deliberately no third-party form handler: personal messages go directly to
 * the named address in the privacy notice.
 */

export const metadata: Metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description: `How to reach ${OPERATOR_NAME}, the company behind KooS, and where to send a privacy request.`,
  openGraph: {
    title: 'Contact KooS',
    description: 'One email address, and the company behind KooS.',
    url: '/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact KooS',
    description: 'One email address, and the company behind KooS.',
  },
}

export default function Contact() {
  return (
    <>
      <JsonLd data={contactPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="Contact" title="One address, read by a person">
          There is no contact form on this site. A form would route whatever
          you wrote through somebody else first, and the messages that arrive
          here tend to be personal.
        </PageIntro>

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
                    href="/privacy"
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
                  Press, partnerships, or anything about the company.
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
                  your local emergency number. If you are being hurt or
                  controlled by a partner, a domestic abuse service in your
                  country can help, and they will take you seriously.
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
