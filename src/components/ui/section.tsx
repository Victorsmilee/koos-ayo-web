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
        'px-4 py-11 sm:px-6 sm:py-14 lg:px-10 lg:py-[4.5rem]',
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
    <Section className="border-b border-line/70 pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pb-12 lg:pt-16">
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

/**
 * The editorial split: running text on one side, a photograph on the other.
 *
 * **Text is always first in the source.** On a phone there is one column, so
 * source order is reading order, and a photograph placed before its own
 * heading reads as an orphan: it lands directly under the previous section's
 * photograph with only a hairline between them, and the page turns into a
 * queue of pictures. Five sections did exactly that until 11 Dec 2026,
 * because the markup put the figure first and pushed it right with
 * `lg:order-last`, a class that does nothing below 1024px.
 *
 * Every split on this site is text left, photograph right from `lg` up, so
 * there is no side to choose and no prop for one. If a section ever needs the
 * photograph on the left, add `mediaSide` here rather than reintroducing an
 * order class at the call site, because that is the thing that broke mobile.
 */
export function Split({
  children,
  media,
  className = '',
}: {
  /** The text column. First in the source, and so first on a phone. */
  children: ReactNode
  /** The photograph. Right of the text from `lg` up, below it on a phone. */
  media: ReactNode
  className?: string
}) {
  return (
    <div
      className={`grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-14 ${className}`}
    >
      <div className="lg:col-span-6">{children}</div>
      <div className="lg:col-span-6">{media}</div>
    </div>
  )
}
