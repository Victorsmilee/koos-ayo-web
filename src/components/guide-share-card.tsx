'use client'

import { useState } from 'react'
import { siteHref } from '@/lib/site'

/**
 * Clean editorial share card on every guide so each article doubles as
 * ready-made social content (copy link, LinkedIn, and X). Uses rel="noopener
 * noreferrer" on every external window link.
 */
export default function GuideShareCard({
  slug,
  title,
  quote,
}: {
  slug: string
  title: string
  quote: string
}) {
  const [copied, setCopied] = useState(false)
  const url = siteHref(`/guides/${slug}`)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`
  const xUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `${title}: ${quote}`,
  )}&url=${encodeURIComponent(url)}`

  return (
    <aside
      aria-label="Share this guide"
      className="mt-12 rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
        Share this reflection
      </p>
      <blockquote className="mt-3 font-serif text-xl font-medium leading-snug text-ink sm:text-2xl">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <p className="mt-3 text-xs text-muted">
        From KooS Guides &middot; koos-ayo.com
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex min-h-[40px] items-center rounded-koos border border-control-line bg-raised px-4 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {copied ? 'Link copied' : 'Copy guide link'}
        </button>
        <a
          href={linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center rounded-koos border border-line bg-raised px-4 text-sm font-medium text-muted no-underline transition-colors hover:border-line-strong hover:text-ink"
        >
          Share on LinkedIn
        </a>
        <a
          href={xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center rounded-koos border border-line bg-raised px-4 text-sm font-medium text-muted no-underline transition-colors hover:border-line-strong hover:text-ink"
        >
          Share on X
        </a>
      </div>
    </aside>
  )
}
