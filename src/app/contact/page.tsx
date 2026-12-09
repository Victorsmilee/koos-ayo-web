import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import { PageIntro, Prose, Section } from '@/components/ui/section'
import { CONTACT_EMAIL } from '@/lib/nav'
import {
  OPERATOR_ADDRESS,
  OPERATOR_COUNTRY,
  OPERATOR_NAME,
} from '@/lib/operator'

/**
 * Contact.
 *
 * NO FORM, DELIBERATELY. A contact form on this site would mean a third party
 * form handler receiving whatever somebody chose to type, and the one kind of
 * message most likely to arrive here is a personal one about a relationship.
 * An email address sends that to us and to nobody else. It is also the
 * address already named in the privacy notice, so a data request arrives
 * where the notice says it will.
 *
 * No response time is promised. A promise nobody is rostered to keep is worse
 * than no promise.
 */

export const metadata: Metadata = {
  title: 'Contact',
  alternates: { canonical: '/contact' },
  description: `How to reach ${OPERATOR_NAME}, the company behind KooS, and where to send a privacy request.`,
  openGraph: {
    title: 'Contact KooS',
    description: 'One email address, and the company behind KooS.',
    type: 'website',
  },
}

export default function Contact() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <PageIntro eyebrow="Contact" title="One address, read by a person">
          There is no contact form on this site. A form would route whatever
          you wrote through somebody else first, and the messages that arrive
          here tend to be personal.
        </PageIntro>

        <Section className="pt-4 sm:pt-6 lg:pt-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <a
                className="inline-flex min-h-[52px] items-center rounded-koos bg-accent px-7 text-base font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover"
                href={`mailto:${CONTACT_EMAIL}`}
              >
                {CONTACT_EMAIL}
              </a>
              <Prose>
                <p className="mt-6 text-base text-muted">
                  We read what arrives. We do not promise a response time,
                  because there is nobody rostered to keep that promise yet and
                  a promise like that is easy to make and awkward to break.
                </p>
              </Prose>

              <h2 className="mt-10 font-serif text-2xl leading-tight">
                What to use it for
              </h2>
              <ul className="mt-4 grid gap-4">
                <Use title="A privacy request">
                  Asking for a copy of your data, a correction, or deletion.
                  The{' '}
                  <Link className="font-semibold text-accent underline" href="/privacy">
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

            <div>
              <div className="rounded-koos border border-line bg-surface p-6">
                <h2 className="font-serif text-2xl leading-tight">The company</h2>
                <address className="mt-4 not-italic text-base text-ink">
                  <span className="font-semibold">{OPERATOR_NAME}</span>
                  <br />
                  {OPERATOR_ADDRESS}
                  <br />
                  {OPERATOR_COUNTRY}
                </address>
                <p className="mt-4 text-base text-muted">
                  The same company is named as the data controller in the
                  privacy notice and in our record of processing. If you ever
                  see a different name on something that claims to be KooS, it
                  is not us.
                </p>
              </div>

              <div className="mt-6 rounded-koos border border-line bg-surface p-6">
                <h2 className="font-serif text-2xl leading-tight">
                  If you are not safe
                </h2>
                <p className="mt-3 text-base text-muted">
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
    <li className="rounded-koos border border-line bg-raised p-5">
      <h3 className="font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-base text-muted">{children}</p>
    </li>
  )
}
