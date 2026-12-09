import type { ReactNode } from 'react'

/**
 * Vertical rhythm and horizontal caps, in one place.
 *
 * Two width caps, deliberately different. `content` is 1440px and governs
 * layout: heroes, card grids, anything the eye scans. `prose` is 640px and
 * governs running text, because paragraph measure is a readability constraint
 * and card layout is not. A wide section holding a narrow paragraph is correct,
 * not an inconsistency.
 *
 * Section padding steps 48 / 64 / 96 by breakpoint. Picking spacing per section
 * is how a page ends up with eleven different gaps and no rhythm.
 */
export function Section({
  children,
  tone = 'page',
  className = '',
  id,
}: {
  children: ReactNode
  /**
   * Which of the three grounds this band sits on. There are only three, and
   * adding a fourth means re-measuring every text colour against it.
   */
  tone?: 'page' | 'surface'
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={[
        'px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-24',
        tone === 'surface' ? 'border-y border-line bg-surface' : '',
        className,
      ].join(' ')}
    >
      <div className="mx-auto max-w-content">{children}</div>
    </section>
  )
}

/** Running text. Capped at 640px wherever it appears. */
export function Prose({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`max-w-prose ${className}`}>{children}</div>
}

/**
 * The small uppercase label above a heading.
 *
 * Wide tracking is not decoration: uppercase at normal tracking reads as
 * shouting, and this appears above the most emotionally loaded headings on
 * the site.
 */
export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-semibold uppercase tracking-eyebrow text-accent">
      {children}
    </p>
  )
}

/**
 * Section heading. `balance` stops a two-word orphan on the last line, which
 * is the single most common way a good headline looks accidental.
 */
export function SectionTitle({
  children,
  as: Tag = 'h2',
  className = '',
}: {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  className?: string
}) {
  return (
    <Tag
      className={`mt-3 text-pretty font-serif text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${className}`}
      style={{ textWrap: 'balance' }}
    >
      {children}
    </Tag>
  )
}
