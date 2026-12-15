import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/site-header'
import SiteFooter from '@/components/site-footer'
import TherapistInterestForms from '@/components/therapist-interest-forms'
import JsonLd from '@/components/json-ld'
import {
  PageIntro,
  Prose,
  Section,
  SectionEyebrow,
  SectionTitle,
} from '@/components/ui/section'
import { SAFETY_HREF } from '@/lib/nav'
import { therapistsPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Certified Therapist Directory "Coming Soon" preview page.
 *
 * Clearly distinguishes self-reflection from licensed clinical care and
 * provides two lightweight interest forms (seekers and certified therapists).
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/therapists')

  return {
    title: ui.meta.therapists.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.therapists.description,
    openGraph: {
      title: ui.meta.therapists.title,
      description: ui.meta.therapists.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.therapists.title,
      description: ui.meta.therapists.description,
    },
  }
}

export default async function TherapistsPage() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const pages = getPagesDictionary(locale, pseudo)
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={therapistsPageSchema()} />
      <SiteHeader />

      <main id="main">
        <PageIntro
          eyebrow={pages.therapists.eyebrow}
          title={pages.therapists.heading}
        >
          {pages.therapists.intro}
        </PageIntro>

        <Section className="pt-8 sm:pt-12 lg:pt-14">
          {locale !== 'en' && (
            <p className="mb-6 rounded-koos border border-line bg-surface px-4 py-3 text-xs leading-relaxed text-muted">
              {pages.common.languageNoteEnglishOriginal}
            </p>
          )}
          <TherapistInterestForms />
        </Section>

        <Section tone="surface">
          <div className="max-w-2xl">
            <SectionEyebrow>How vetting is planned to work</SectionEyebrow>
            <SectionTitle>Independent clinicians, never paid placement</SectionTitle>
            <Prose>
              <ul className="mt-6 space-y-3 text-base leading-relaxed text-muted">
                <li>
                  Every listed practitioner would be verified against a
                  recognised national or regional licensing body before
                  appearing.
                </li>
                <li>
                  Your private KooS reflections would never be shared with a
                  therapist automatically. Only you would decide what to bring
                  to a session.
                </li>
                <li>
                  Need urgent crisis or safety support today?{' '}
                  <Link
                    href={localePath(locale, SAFETY_HREF)}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {ui.nav.safety}
                  </Link>
                  .
                </li>
              </ul>
            </Prose>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  )
}
