'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { PRIMARY_NAV, QUIZ_CTA, QUIZ_HREF, live } from '@/lib/nav'
import { ButtonArrow } from './ui/button'
import ThemeToggle from './theme-toggle'
import Wordmark from './wordmark'

/**
 * One header for every page.
 *
 * Strictly three zones: Wordmark, single-line navigation links, primary action
 * (plus the quiet theme toggle). No header pills or status badges attached to
 * the brand lockup.
 *
 * The mobile menu uses a native <dialog> via showModal() so focus trapping,
 * Escape-to-close, and inert background handling come straight from the browser.
 */
export default function SiteHeader({
  sticky = true,
}: {
  /** Kept optional for backwards compatibility; header badges are intentionally omitted. */
  badge?: string
  /**
   * Off for the survey and the quiz so focused task flows with a bottom sticky
   * bar are never squeezed between two fixed bars on a phone.
   */
  sticky?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const dialog = useRef<HTMLDialogElement | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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
        'z-40 border-b transition-[background-color,border-color,padding,box-shadow] duration-200 ease-koos',
        sticky ? 'sticky top-0 backdrop-blur-md' : '',
        compact && sticky
          ? 'border-line bg-bg/92 py-2.5 shadow-[0_1px_12px_rgba(42,35,32,0.05)]'
          : 'border-line/50 bg-bg/80 py-3.5',
      ].join(' ')}
    >
      <div className="mx-auto flex max-w-content items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand wordmark (always >= 120px per brand minimum) */}
        <Link
          href="/"
          aria-label="KooS, home"
          className="inline-flex shrink-0 items-center no-underline transition-opacity duration-200 hover:opacity-85"
        >
          <Wordmark
            className="text-ink"
            width={compact && sticky ? '124px' : '136px'}
          />
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {live(PRIMARY_NAV).map((item) => {
              const current = pathname === item.href
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    className={[
                      'relative inline-flex py-1.5 text-sm font-medium whitespace-nowrap shrink-0 no-underline transition-colors duration-150',
                      current
                        ? 'text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-accent'
                        : 'text-muted hover:text-ink',
                    ].join(' ')}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Zone 3: Theme control + single primary action */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <Link
            href={QUIZ_HREF}
            className="group hidden min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-koos bg-accent px-5 text-sm font-semibold text-on-accent no-underline shadow-koos-cta transition-[transform,background-color,box-shadow] duration-200 ease-koos hover:-translate-y-px hover:bg-accent-hover hover:shadow-koos-cta-hover active:translate-y-0 active:scale-[0.985] sm:inline-flex"
          >
            <span>{QUIZ_CTA}</span>
            <ButtonArrow />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-koos border border-line bg-raised text-ink shadow-koos-card transition-colors hover:border-line-strong lg:hidden"
          >
            <span className="sr-only">Open menu</span>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none">
              <path
                d="M3.5 6h13M3.5 10h13M3.5 14h13"
                stroke="currentColor"
                strokeWidth="1.75"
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
          if (e.target === dialog.current) setOpen(false)
        }}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink backdrop:bg-ink/40"
      >
        <div className="flex h-full flex-col px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between border-b border-line pb-4">
            <Wordmark className="text-ink" width="132px" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-koos border border-line bg-raised text-ink transition-colors hover:border-line-strong"
            >
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="none">
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <nav aria-label="Menu" className="mt-4 flex-1 overflow-y-auto">
            <ul className="divide-y divide-line">
              {live(PRIMARY_NAV).map((item) => {
                const current = pathname === item.href
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? 'page' : undefined}
                      className={[
                        'flex min-h-[56px] items-center justify-between px-2 text-lg font-medium no-underline transition-colors',
                        current ? 'text-accent' : 'text-ink hover:text-accent',
                      ].join(' ')}
                    >
                      <span>{item.label}</span>
                      {current && (
                        <span className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Pinned to the bottom, where a thumb is. */}
          <Link
            href={QUIZ_HREF}
            className="group mt-4 flex min-h-[54px] items-center justify-center gap-2 rounded-koos bg-accent px-6 text-base font-semibold text-on-accent no-underline shadow-koos-cta transition-colors hover:bg-accent-hover"
          >
            <span>{QUIZ_CTA}</span>
            <ButtonArrow />
          </Link>
        </div>
      </dialog>
    </header>
  )
}
