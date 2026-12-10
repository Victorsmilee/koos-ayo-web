'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { ButtonArrow, ctaClass, type CTATone } from './ui/button'
import { homeCtaClicked } from '@/lib/events'
import type { VariantId } from '@/lib/experiments'

/**
 * A call to action that reports that it was clicked.
 *
 * Shares the exact styling and directional affordance of `<CTA>` so tracked
 * and untracked actions stay visually identical across the site.
 */
export default function TrackedCTA({
  href,
  children,
  variant,
  placement,
  tone = 'primary',
  className = '',
  arrow,
}: {
  href: string
  children: ReactNode
  variant: VariantId
  /** Where on the page this button sits, so two buttons are distinguishable. */
  placement: string
  tone?: CTATone
  className?: string
  arrow?: boolean
}) {
  const showArrow = arrow ?? tone === 'primary'
  return (
    <Link
      href={href}
      className={ctaClass(tone, className)}
      onClick={() => homeCtaClicked(variant, placement)}
    >
      <span>{children}</span>
      {showArrow && <ButtonArrow />}
    </Link>
  )
}
