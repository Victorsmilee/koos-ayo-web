import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import SafetyCountrySelector from '@/components/safety-country-selector'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { CONTACT_EMAIL, THERAPISTS_HREF } from '@/lib/nav'
import { safetyPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Always-accessible Safety and Support page.
 *
 * Linked from the header, footer, quiz shell, guides, terms, and contact so
 * anyone experiencing threats, coercion, or danger can reach free,
 * confidential international helplines immediately without signing up.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/safety')

  return {
    title: ui.meta.safety.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.safety.description,
    openGraph: {
      title: ui.meta.safety.title,
      description: ui.meta.safety.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.safety.title,
      description: ui.meta.safety.description,
    },
  }
}

const HELPLINES = [
  {
    region: 'Worldwide directory',
    name: 'Find A Helpline',
    detail:
      'Free, confidential support from local crisis lines in more than 130 countries by phone, text, or chat.',
    contact: 'Open Find A Helpline',
    href: 'https://findahelpline.com/',
    external: true,
  },
  {
    region: 'European Union and EEA',
    name: 'Emergency Services',
    detail:
      'Free emergency response from any phone across every European Union member state, 24 hours a day.',
    contact: 'Call 112',
    href: 'tel:112',
    external: false,
  },
  {
    region: 'United Kingdom',
    name: 'National Domestic Abuse Helpline (Refuge)',
    detail:
      'Free, confidential 24-hour support. For immediate danger, call 999 (press 55 if you cannot speak).',
    contact: 'Call 0808 2000 247',
    href: 'tel:08082000247',
    external: false,
  },
  {
    region: 'United States and Canada',
    name: 'National Domestic Violence Hotline & 988 Lifeline',
    detail:
      'Free 24-hour domestic violence support at 1-800-799-7233, or call or text 988 for immediate crisis support. In immediate danger, call 911.',
    contact: 'Call 1-800-799-7233',
    href: 'tel:18007997233',
    external: false,
  },
] as const

export default async function SafetyPage() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={safetyPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.safety.eyebrow}
          title={pages.safety.heading}
        >
          {pages.safety.intro}
        </PageIntro>

        <Section className="pt-8 sm:pt-12 lg:pt-14">
          <SafetyCountrySelector copy={pages.safety} />

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {HELPLINES.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                    {item.region}
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-medium text-ink">
                    {item.name}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </div>
                <p className="mt-5">
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                  >
                    {item.contact}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="surface">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionEyebrow>{pages.safety.eyebrow}</SectionEyebrow>
              <SectionTitle>{pages.safety.notForAbuseHeading}</SectionTitle>
              <Prose>
                <p className="mt-5 text-base leading-relaxed text-ink">
                  {pages.safety.notForAbuseBody}
                </p>
              </Prose>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-koos-lg border border-line bg-raised p-6 shadow-koos-card sm:p-7">
                <h2 className="font-serif text-xl font-medium text-ink">
                  {pages.therapists.heading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {pages.therapists.intro}
                </p>
                <p className="mt-4">
                  <Link
                    href={localePath(locale, THERAPISTS_HREF)}
                    className="text-sm font-semibold text-accent underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                  >
                    {ui.nav.therapists}
                  </Link>
                </p>
                <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-semibold text-ink underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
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
