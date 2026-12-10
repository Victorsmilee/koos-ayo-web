import type { ReactNode } from 'react'

/**
 * Vertical rhythm and horizontal caps, in one place.
 *
 * Two width caps, deliberately different: `content` (1240px) governs editorial
 * grids and photography splits, while `prose` (640px) keeps running copy at
 * an effortless reading measure.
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
        'px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-28',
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
 * Editorial section kicker with a crisp architectural hairline rule.
 */
export function SectionEyebrow({
  children,
  align = 'left',
}: {
  children: ReactNode
  align?: 'left' | 'center'
}) {
  return (
    <p
      className={[
        'inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-eyebrow text-accent',
        align === 'center' ? 'justify-center' : '',
      ].join(' ')}
    >
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-accent/60" />
      <span>{children}</span>
    </p>
  )
}

/**
 * Section heading. Balanced line wrapping stops isolated orphan words.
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
      className={`mt-3.5 text-pretty font-serif text-3xl font-medium leading-[1.14] tracking-[-0.022em] text-ink sm:text-4xl lg:text-[2.75rem] ${className}`}
      style={{ textWrap: 'balance' }}
    >
      {children}
    </Tag>
  )
}

/**
 * The top of a secondary page. Every secondary page opens with the same
 * disciplined cadence: kicker, balanced display title, and concise lead.
 */
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <Section className="border-b border-line/70 pb-10 pt-12 sm:pb-12 sm:pt-16 lg:pb-14 lg:pt-20">
      <SectionEyebrow>{eyebrow}</SectionEyebrow>
      <SectionTitle
        as="h1"
        className="max-w-4xl text-4xl leading-[1.09] tracking-[-0.028em] sm:text-5xl lg:text-[3.35rem]"
      >
        {title}
      </SectionTitle>
      {children ? (
        <Prose>
          <p className="mt-5 text-lg leading-relaxed text-muted sm:text-[1.15rem]">
            {children}
          </p>
        </Prose>
      ) : null}
    </Section>
  )
}
