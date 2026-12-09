'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { PRIMARY_NAV, QUIZ_CTA, QUIZ_HREF, live } from '@/lib/nav'
import ThemeToggle from './theme-toggle'
import Wordmark from './wordmark'

/**
 * One header for every page.
 *
 * THE MOBILE MENU IS A <dialog>, not a div with a z-index. The browser then
 * does the three things a hand-rolled menu almost always gets wrong: it traps
 * focus inside, it closes on Escape, and it makes everything behind it inert
 * so a screen reader cannot wander into the page underneath while the menu is
 * open.
 *
 * It compacts on scroll rather than hiding. A header that disappears and
 * reappears is the single most common way a sticky bar becomes annoying on a
 * phone, and the quiz button is the thing we least want to take away.
 */
export default function SiteHeader({
  badge,
  sticky = true,
}: {
  badge?: string
  /**
   * Off for the survey and the quiz.
   *
   * Those are focused task flows with their own sticky bar at the bottom, and
   * a marketing header pinned at the top squeezes the question between two
   * fixed bars on a phone. It also broke the survey's own test, which checks
   * nothing is left hidden behind a sticky bar once you have scrolled as far
   * as you can.
   */
  sticky?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const dialog = useRef<HTMLDialogElement | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Route change closes the menu. Without this, tapping a link navigates and
  // leaves the menu covering the page you just asked for.
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  return (
    <header
      className={[
        'z-40 border-b bg-bg/90 transition-all',
        sticky ? 'sticky top-0 backdrop-blur' : '',
        compact && sticky ? 'border-line py-2' : 'border-transparent py-4',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="KooS, home" className="shrink-0 no-underline">
          <Wordmark className="text-ink" width={compact && sticky ? '116px' : '132px'} />
        </Link>

        {/* Desktop. Hidden below lg because seven items do not fit on a phone
            and a horizontally scrolling nav is worse than a menu. */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {live(PRIMARY_NAV).map((item) => {
              const current = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    className={[
                      'text-sm font-medium no-underline transition-colors',
                      current ? 'text-accent' : 'text-ink hover:text-accent',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {badge && (
            <span className="hidden rounded-full border border-line bg-raised px-3 py-1 text-xs font-semibold text-muted sm:inline">
              {badge}
            </span>
          )}
          <ThemeToggle />

          <Link
            href={QUIZ_HREF}
            className="hidden min-h-[44px] items-center rounded-koos bg-accent px-5 text-sm font-semibold text-on-accent no-underline transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            {QUIZ_CTA}
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-koos border border-line text-ink lg:hidden"
          >
            <span className="sr-only">Open menu</span>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none">
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // Clicking the backdrop closes it. The dialog element reports a
          // click on itself when the backdrop is hit.
          if (e.target === dialog.current) setOpen(false)
        }}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink backdrop:bg-ink/40"
      >
        <div className="flex h-full flex-col px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <Wordmark className="text-ink" width="132px" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-koos border border-line"
            >
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none">
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Menu" className="mt-6 flex-1 overflow-y-auto">
            <ul className="space-y-1">
              {live(PRIMARY_NAV).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className="flex min-h-[56px] items-center rounded-koos px-3 text-lg font-medium text-ink no-underline hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Pinned to the bottom, where a thumb is. */}
          <Link
            href={QUIZ_HREF}
            className="mt-4 flex min-h-[56px] items-center justify-center rounded-koos bg-accent px-6 text-base font-semibold text-on-accent no-underline"
          >
            {QUIZ_CTA}
          </Link>
        </div>
      </dialog>
    </header>
  )
}
