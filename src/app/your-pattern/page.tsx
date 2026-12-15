import type { Metadata } from 'next'
import Link from 'next/link'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import ThemeToggle from '@/components/theme-toggle'
import Wordmark from '@/components/wordmark'
import { quizPageSchema } from '@/lib/schema'
import { localeAlternates, localePath } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getUiDictionary } from '@/lib/locales/ui'
import QuizClient from './quiz-client'

/**
 * The onboarding quiz, at /<lang>/your-pattern.
 *
 * No analytics, no pixel, no third-party script. Focused top bar carries only
 * the wordmark and theme control so nothing competes with the questions.
 */

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)
  const alts = localeAlternates(locale, '/your-pattern')

  return {
    title: ui.meta.yourPattern.title,
    alternates: { canonical: alts.canonical, languages: alts.languages },
    description: ui.meta.yourPattern.description,
    openGraph: {
      title: ui.meta.yourPattern.title,
      description: ui.meta.yourPattern.description,
      url: alts.canonical,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: ui.meta.yourPattern.title,
      description: ui.meta.yourPattern.description,
    },
  }
}

export default async function YourPattern() {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)

  return (
    <>
      <JsonLd data={quizPageSchema()} />
      <header className="border-b border-line/70 bg-bg/85 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-content items-center justify-between gap-4">
          <Link
            href={localePath(locale, '/')}
            aria-label={`KooS ${ui.nav.home}`}
            className="inline-flex shrink-0 items-center text-ink no-underline transition-opacity hover:opacity-85"
          >
            <Wordmark width="136px" />
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" className="min-h-[70dvh]">
        <QuizClient />
      </main>

      <SiteFooter />
    </>
  )
}
