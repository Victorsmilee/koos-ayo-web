import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * The two buttons this site has.
 *
 * `primary` is the accent fill and there is **one per screenful**. Tactile
 * surface lighting, crisp single-line label, smooth compositor-only micro-lift,
 * and a subtle directional arrow that rewards hover without shouting.
 *
 * `secondary` is a crisp hairline button on the raised layer, the honest
 * second option, never a washed-out copy of the primary action.
 *
 * 52px minimum height everywhere. On a phone that is the difference between
 * tapping and aiming.
 */
const base =
  'group inline-flex min-h-[52px] max-w-full items-center justify-center gap-2.5 whitespace-normal text-center leading-snug sm:whitespace-nowrap shrink-0 ' +
  'rounded-koos px-6 py-2.5 sm:px-7 text-[15px] font-semibold tracking-[-0.005em] no-underline ' +
  'transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-koos ' +
  'active:translate-y-0 active:scale-[0.985] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-accent'

const tones = {
  // on-accent, never text-white: dark mode lightens the accent and white
  // drops to 2.8:1 against it.
  primary:
    'bg-accent text-on-accent shadow-koos-cta ' +
    'hover:-translate-y-px hover:bg-accent-hover hover:shadow-koos-cta-hover',
  secondary:
    'border border-line-strong bg-raised text-ink shadow-koos-card ' +
    'hover:-translate-y-px hover:border-accent/60 hover:bg-accent-soft/50 hover:text-accent',
} as const

export type CTATone = keyof typeof tones

/**
 * The class list, on its own.
 *
 * `TrackedCTA` is a client component because it reports a click, and it must
 * look identical to this one. Exporting the string is what stops the two
 * drifting into two slightly different buttons.
 */
export function ctaClass(tone: CTATone = 'primary', className = '') {
  return `${base} ${tones[tone]} ${className}`.trim()
}

export function ButtonArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-200 ease-koos group-hover:translate-x-0.5"
      fill="none"
    >
      <path
        d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CTA({
  href,
  children,
  tone = 'primary',
  className = '',
  external = false,
  arrow,
}: {
  href: string
  children: ReactNode
  tone?: CTATone
  className?: string
  external?: boolean
  /** Shows a crisp directional arrow; defaults to true on primary CTAs. */
  arrow?: boolean
}) {
  const cls = ctaClass(tone, className)
  const showArrow = arrow ?? tone === 'primary'
  const content = (
    <>
      <span>{children}</span>
      {showArrow && <ButtonArrow />}
    </>
  )

  if (external) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  )
}
