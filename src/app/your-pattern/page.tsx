import type { Metadata } from 'next'
import Link from 'next/link'
import SiteFooter from '@/components/site-footer'
import JsonLd from '@/components/json-ld'
import ThemeToggle from '@/components/theme-toggle'
import Wordmark from '@/components/wordmark'
import { quizPageSchema } from '@/lib/schema'
import QuizClient from './quiz-client'

/**
 * The onboarding quiz, at /your-pattern.
 *
 * No analytics, no pixel, no third-party script. Focused top bar carries only
 * the wordmark and theme control so nothing competes with the questions.
 */
export const metadata: Metadata = {
  title: 'Your pattern',
  alternates: { canonical: '/your-pattern' },
  description:
    'A few questions about what happens when you disagree, and the one thing most likely to change how the next one goes.',
  openGraph: {
    title: 'Your pattern, in about two minutes',
    description:
      'Two minutes. At the end, the one thing most likely to change how your next disagreement goes.',
    url: '/your-pattern',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your pattern, in about two minutes',
    description:
      'Two minutes. At the end, the one thing most likely to change how your next disagreement goes.',
  },
}

export default function YourPattern() {
  return (
    <>
      <JsonLd data={quizPageSchema()} />
      <header className="border-b border-line/70 bg-bg/85 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-content items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="KooS home"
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
