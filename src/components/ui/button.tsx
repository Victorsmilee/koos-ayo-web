import Link from 'next/link'
import type { ReactNode } from 'react'

/**
 * The two buttons this site has.
 *
 * `primary` is the accent fill and there is **one per screenful**. The accent
 * is spent, not sprinkled: a view with it in six places has no focal point and
 * the reader has to decide what matters, which is the job the page was
 * supposed to do for them. A long page may carry it more than once, at the top
 * and at the end, because by the time someone has scrolled past six sections
 * the first button is no longer on screen to point at anything.
 *
 * `secondary` is an outline on the raised surface. It is the honest second
 * option, not a dimmer version of the first.
 *
 * 52px minimum height everywhere. On a phone that is the difference between
 * tapping and aiming.
 */
const base =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-koos px-7 ' +
  'text-base font-semibold no-underline transition-colors ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-accent'

const tones = {
  // on-accent, never text-white: dark mode lightens the accent and white
  // drops to 2.8:1 against it.
  primary: 'bg-accent text-on-accent hover:bg-accent-hover',
  secondary:
    'border border-line-strong bg-raised text-ink hover:border-accent hover:text-accent',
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
  return `${base} ${tones[tone]} ${className}`
}

export function CTA({
  href,
  children,
  tone = 'primary',
  className = '',
  external = false,
}: {
  href: string
  children: ReactNode
  tone?: CTATone
  className?: string
  external?: boolean
}) {
  const cls = ctaClass(tone, className)
  if (external) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
