'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ctaClass, type CTATone } from './ui/button'
import { homeCtaClicked } from '@/lib/events'
import type { VariantId } from '@/lib/experiments'

/**
 * A call to action that reports that it was clicked.
 *
 * WHY THIS IS SEPARATE FROM <CTA>
 * The homepage is a server component so the split test variant is decided
 * before anything reaches the browser, which is what stops the headline
 * flickering from one version to the other on load. Only the buttons need to
 * run in the browser, so only the buttons are a client component.
 *
 * WHAT IT SENDS
 * The variant letter and the placement, nothing else. There is no person in
 * that, and `lib/events.ts` is the only file allowed to call the analytics
 * library at all.
 *
 * The click is reported and then the navigation happens as normal. It is not
 * awaited: a button that waits for an analytics request before moving is a
 * button that feels broken on a slow connection, and a lost event matters far
 * less than a lost visitor.
 */
export default function TrackedCTA({
  href,
  children,
  variant,
  placement,
  tone = 'primary',
  className = '',
}: {
  href: string
  children: ReactNode
  variant: VariantId
  /** Where on the page this button sits, so two buttons are distinguishable. */
  placement: string
  tone?: CTATone
  className?: string
}) {
  return (
    <Link
      href={href}
      className={ctaClass(tone, className)}
      onClick={() => homeCtaClicked(variant, placement)}
    >
      {children}
    </Link>
  )
}
