'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { localePath, stripLocalePrefix } from '@/lib/i18n'
import { getPagesDictionary } from '@/lib/locales/pages'
import { getUiDictionary, type UiDictionary } from '@/lib/locales/ui'
import {
  HEADER_NAV,
  QUIZ_HREF,
  live,
  type HeaderNavEntry,
} from '@/lib/nav'
import AccountLinks from './account-links'
import LanguageSelector from './language-selector'
import { useLocale } from './locale-provider'
import { ButtonArrow } from './ui/button'
import ThemeToggle from './theme-toggle'
import Wordmark from './wordmark'

function localizedNavLabel(
  href: string,
  fallback: string,
  nav: UiDictionary['nav'],
): string {
  switch (href) {
    case '/':
      return nav.home
    case '/products':
      return nav.products
    case '/how-it-works':
      return nav.howItWorks
    case '/guides':
      return nav.guides
    case '/about':
      return nav.aboutKoos
    case '/our-story':
      return nav.ourStory
    case '/contact':
      return nav.contact
    case '/research':
      return nav.research
    case '/results':
      return nav.researchResults
    case '/pricing':
      return nav.pricing
    case '/therapists':
      return nav.therapists
    case '/safety':
      return nav.safety
    case '/your-pattern':
      return nav.yourPattern
    case '/privacy':
      return nav.privacy
    case '/terms':
      return nav.terms
    default:
      return fallback
  }
}

function localizedGroupLabel(
  id: string,
  fallback: string,
  nav: UiDictionary['nav'],
): string {
  if (id === 'products') return nav.products
  if (id === 'about') return nav.about
  if (id === 'more') return nav.more
  return fallback
}

function localizedItemDescription(
  href: string,
  fallback: string | undefined,
  nav: UiDictionary['nav'],
  productsMap: Record<string, { shortDescription: string }>,
): string | undefined {
  if (href.startsWith('/products/')) {
    const slug = href.slice('/products/'.length)
    return productsMap[slug]?.shortDescription ?? fallback
  }
  switch (href) {
    case '/about':
      return nav.descriptions.aboutKoos
    case '/our-story':
      return nav.descriptions.ourStory
    case '/contact':
      return nav.descriptions.contact
    case '/research':
      return nav.descriptions.research
    case '/results':
      return nav.descriptions.researchResults
    case '/pricing':
      return nav.descriptions.pricing
    case '/therapists':
      return nav.descriptions.therapists
    case '/safety':
      return nav.descriptions.safety
    default:
      return fallback
  }
}

/**
 * One header for every page.
 *
 * Strictly three zones: Wordmark, single-line navigation links/dropdowns, and
 * primary action (plus language selector and quiet theme toggle).
 *
 * SEO AND CRAWLABILITY
 * Every dropdown menu renders its <Link> items in the initial server-rendered
 * HTML and toggles display with CSS visibility/opacity rather than unmounting
 * them. Search engines and AI crawlers read every link on the first pass while
 * CSS `invisible` keeps closed links cleanly out of keyboard Tab order.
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
  const { locale, pseudo } = useLocale()
  const ui = getUiDictionary(locale, pseudo)
  const pagesDict = getPagesDictionary(locale, pseudo)

  const [open, setOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [mobileGroup, setMobileGroup] = useState<string | null>('products')
  const [compact, setCompact] = useState(false)
  const dialog = useRef<HTMLDialogElement | null>(null)
  const navRef = useRef<HTMLElement | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const lastHoverOpenRef = useRef<{ id: string; at: number } | null>(null)
  const rawPathname = usePathname() || '/'
  const { path: pathname } = stripLocalePrefix(rawPathname)

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setOpenGroup(null)
    lastHoverOpenRef.current = null
  }, [rawPathname])

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (open && !el.open) el.showModal()
    if (!open && el.open) el.close()
  }, [open])

  useEffect(() => {
    if (!openGroup) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        lastHoverOpenRef.current = null
        setOpenGroup(null)
      }
    }
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        lastHoverOpenRef.current = null
        setOpenGroup(null)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [openGroup])

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
    },
    [],
  )

  function enterGroup(id: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    lastHoverOpenRef.current = { id, at: Date.now() }
    setOpenGroup(id)
  }

  function leaveGroup(id: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => {
      lastHoverOpenRef.current = null
      setOpenGroup((current) => (current === id ? null : current))
    }, 120)
  }

  function toggleGroup(id: string) {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    const hover = lastHoverOpenRef.current
    if (hover && hover.id === id && Date.now() - hover.at < 400) {
      // Pointer entered and immediately clicked: keep the panel open rather
      // than letting click cancel the hover-open in the same event batch.
      lastHoverOpenRef.current = null
      setOpenGroup(id)
      return
    }
    lastHoverOpenRef.current = null
    setOpenGroup((current) => (current === id ? null : id))
  }

  function isGroupActive(entry: Extract<HeaderNavEntry, { kind: 'group' }>): boolean {
    if (entry.overviewHref && pathname === entry.overviewHref) return true
    return live(entry.items).some(
      (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
    )
  }

  const homeHref = localePath(locale, '/')
  const quizHref = localePath(locale, QUIZ_HREF)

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
      {/* A quiet line of its own above the bar on a desktop. The bar was
          already too full at 1024px: in Portuguese the language picker
          covered the "More" menu, so the picker sits up here too. The theme
          toggle moved up beside it at this width too, so the two "how this
          page looks" controls sit together rather than the toggle living a
          row away, down by the quiz CTA. */}
      <div className="mx-auto hidden max-w-content items-center justify-end gap-3 px-10 pb-1.5 lg:flex">
        <div className="flex items-center gap-2.5">
          <LanguageSelector variant="desktop" />
          <ThemeToggle />
        </div>
        <AccountLinks
          from="header"
          className="flex items-center gap-5"
          linkClassName="inline-flex min-h-[28px] items-center text-sm font-medium text-ink no-underline hover:text-accent hover:underline hover:underline-offset-4"
          createClassName="inline-flex min-h-[28px] items-center text-sm font-semibold text-accent no-underline hover:underline hover:underline-offset-4"
        />
      </div>
      <div className="mx-auto flex max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:gap-5 lg:px-10">
        {/* Zone 1: Brand wordmark (always >= 120px per brand minimum) */}
        <Link
          href={homeHref}
          aria-label={`KooS, ${ui.nav.home}`}
          className="inline-flex shrink-0 items-center no-underline transition-opacity duration-200 hover:opacity-85"
        >
          <Wordmark
            className="text-ink"
            width={compact && sticky ? '124px' : '136px'}
          />
        </Link>

        {/* Zone 2: Clean single-line links and SEO-safe SSR dropdown groups */}
        <nav ref={navRef} aria-label="Main" className="hidden min-w-0 lg:block">
          <ul className="flex items-center gap-4 xl:gap-6">
            {HEADER_NAV.map((entry) => {
              if (entry.kind === 'link') {
                const { item } = entry
                if (item.status === 'planned') return null
                const current = pathname === item.href
                const label = localizedNavLabel(item.href, item.label, ui.nav)
                return (
                  <li key={item.href}>
                    <Link
                      href={localePath(locale, item.href)}
                      aria-current={current ? 'page' : undefined}
                      className={[
                        'relative inline-flex py-1.5 text-sm font-medium whitespace-nowrap shrink-0 no-underline transition-colors duration-150',
                        current
                          ? 'text-accent after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-accent'
                          : 'text-muted hover:text-ink',
                      ].join(' ')}
                    >
                      {label}
                    </Link>
                  </li>
                )
              }

              const items = live(entry.items)
              const expanded = openGroup === entry.id
              const active = isGroupActive(entry)
              const isProducts = entry.id === 'products'
              const panelId = `nav-panel-${entry.id}`
              const groupLabel = localizedGroupLabel(entry.id, entry.label, ui.nav)

              return (
                <li
                  key={entry.id}
                  className="relative"
                  onMouseEnter={() => enterGroup(entry.id)}
                  onMouseLeave={() => leaveGroup(entry.id)}
                >
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggleGroup(entry.id)}
                    className={[
                      'relative inline-flex items-center gap-1.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                      active || expanded
                        ? 'text-accent'
                        : 'text-muted hover:text-ink',
                      active
                        ? 'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-accent'
                        : '',
                    ].join(' ')}
                  >
                    <span>{groupLabel}</span>
                    <ChevronDown rotated={expanded} />
                  </button>

                  {/* Always rendered in SSR DOM so search & AI crawlers index every link */}
                  <div
                    id={panelId}
                    className={[
                      'absolute top-full z-50 pt-3 transition-[opacity,transform,visibility] duration-150 ease-koos motion-reduce:transition-none',
                      isProducts ? '-left-8 w-[34rem]' : 'right-0 w-72',
                      expanded
                        ? 'visible translate-y-0 opacity-100 pointer-events-auto'
                        : 'invisible translate-y-1 opacity-0 pointer-events-none',
                    ].join(' ')}
                  >
                    <div className="rounded-koos-lg border border-line bg-surface p-3 shadow-koos-media">
                      <ul
                        className={
                          isProducts ? 'grid grid-cols-2 gap-1' : 'space-y-1'
                        }
                      >
                        {items.map((child) => {
                          const childCurrent = pathname === child.href
                          const childLabel = localizedNavLabel(
                            child.href,
                            child.label,
                            ui.nav,
                          )
                          const childDesc = localizedItemDescription(
                            child.href,
                            child.description,
                            ui.nav,
                            pagesDict.productsHub.products,
                          )
                          return (
                            <li key={child.href}>
                              <Link
                                href={localePath(locale, child.href)}
                                aria-current={childCurrent ? 'page' : undefined}
                                onClick={() => setOpenGroup(null)}
                                className={[
                                  'block rounded-koos px-3 py-2.5 no-underline transition-colors duration-150',
                                  childCurrent
                                    ? 'bg-accent-soft text-ink'
                                    : 'hover:bg-raised',
                                ].join(' ')}
                              >
                                <span
                                  className={[
                                    'block text-sm font-semibold leading-snug',
                                    childCurrent ? 'text-accent' : 'text-ink',
                                  ].join(' ')}
                                >
                                  {childLabel}
                                </span>
                                {childDesc && (
                                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                                    {childDesc}
                                  </span>
                                )}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>

                      {entry.overviewHref && (
                        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line px-3 pt-2.5">
                          <Link
                            href={localePath(locale, entry.overviewHref)}
                            onClick={() => setOpenGroup(null)}
                            className="text-xs font-semibold text-accent no-underline hover:underline hover:underline-offset-4"
                          >
                            {isProducts
                              ? ui.nav.seeAllProducts
                              : entry.overviewLabel ?? groupLabel}
                          </Link>
                          <Link
                            href={quizHref}
                            onClick={() => setOpenGroup(null)}
                            className="text-xs font-medium text-muted no-underline hover:text-ink"
                          >
                            {ui.nav.quizCta}
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Zone 3: Language selector + Theme control + single primary action */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Below sm the bar has no room for the language picker as well as
              the menu button: at 320px it pushed the menu off-screen, which
              left a small phone with no navigation at all (FE-5, 23 Dec
              2026). The menu sheet carries the same picker, so nothing is
              lost; the theme toggle stays here below lg because the sheet
              has none. From lg up, both controls live in the quiet row
              above instead, so this copy steps aside rather than doubling
              it. */}
          <div className="hidden sm:block lg:hidden">
            <LanguageSelector variant="desktop" />
          </div>
          <div className="lg:hidden">
            <ThemeToggle />
          </div>

          <Link
            href={quizHref}
            className="group hidden min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 rounded-koos bg-accent px-4 text-sm font-semibold text-on-accent no-underline shadow-koos-cta transition-[transform,background-color,box-shadow] duration-200 ease-koos hover:-translate-y-px hover:bg-accent-hover hover:shadow-koos-cta-hover active:translate-y-0 active:scale-[0.985] sm:inline-flex xl:px-5"
          >
            <span>{ui.nav.quizCta}</span>
            <ButtonArrow />
          </Link>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-haspopup="dialog"
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-koos border border-line bg-raised text-ink shadow-koos-card transition-colors hover:border-line-strong lg:hidden"
          >
            <span className="sr-only">{ui.nav.openMenu}</span>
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
              <span className="sr-only">{ui.nav.closeMenu}</span>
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

          <AccountLinks
            from="header"
            className="mt-4 grid grid-cols-2 gap-2.5"
            linkClassName="inline-flex min-h-[52px] items-center justify-center rounded-koos border border-control-line bg-surface px-3 text-center text-base font-semibold text-ink no-underline hover:border-accent"
          />

          <nav aria-label="Menu" className="mt-4 flex-1 overflow-y-auto">
            <ul className="divide-y divide-line">
              {HEADER_NAV.map((entry) => {
                if (entry.kind === 'link') {
                  const { item } = entry
                  if (item.status === 'planned') return null
                  const current = pathname === item.href
                  const label = localizedNavLabel(item.href, item.label, ui.nav)
                  return (
                    <li key={item.href}>
                      <Link
                        href={localePath(locale, item.href)}
                        aria-current={current ? 'page' : undefined}
                        className={[
                          'flex min-h-[54px] items-center justify-between px-2 text-lg font-medium no-underline transition-colors',
                          current ? 'text-accent' : 'text-ink hover:text-accent',
                        ].join(' ')}
                      >
                        <span>{label}</span>
                        {current && (
                          <span className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                            {ui.nav.currentLabel}
                          </span>
                        )}
                      </Link>
                    </li>
                  )
                }

                const items = live(entry.items)
                const expanded = mobileGroup === entry.id
                const isProducts = entry.id === 'products'
                const groupLabel = localizedGroupLabel(entry.id, entry.label, ui.nav)
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() =>
                        setMobileGroup((current) =>
                          current === entry.id ? null : entry.id,
                        )
                      }
                      className="flex min-h-[54px] w-full items-center justify-between px-2 text-left text-lg font-medium text-ink transition-colors hover:text-accent"
                    >
                      <span>{groupLabel}</span>
                      <ChevronDown rotated={expanded} />
                    </button>

                    {expanded && (
                      <ul className="space-y-1 pb-3 pl-3">
                        {entry.overviewHref && (
                          <li>
                            <Link
                              href={localePath(locale, entry.overviewHref)}
                              className="block rounded-koos px-3 py-2.5 text-sm font-semibold text-accent no-underline hover:bg-raised"
                            >
                              {isProducts
                                ? ui.nav.seeAllProducts
                                : entry.overviewLabel ?? groupLabel}
                            </Link>
                          </li>
                        )}
                        {items.map((child) => {
                          const current = pathname === child.href
                          const childLabel = localizedNavLabel(
                            child.href,
                            child.label,
                            ui.nav,
                          )
                          const childDesc = localizedItemDescription(
                            child.href,
                            child.description,
                            ui.nav,
                            pagesDict.productsHub.products,
                          )
                          return (
                            <li key={child.href}>
                              <Link
                                href={localePath(locale, child.href)}
                                aria-current={current ? 'page' : undefined}
                                className={[
                                  'block rounded-koos px-3 py-2.5 no-underline transition-colors',
                                  current
                                    ? 'bg-accent-soft text-accent'
                                    : 'text-ink hover:bg-raised',
                                ].join(' ')}
                              >
                                <span className="block text-base font-medium">
                                  {childLabel}
                                </span>
                                {childDesc && (
                                  <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                                    {childDesc}
                                  </span>
                                )}
                              </Link>
                            </li>
                          )
                        })}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="mt-2">
              <LanguageSelector variant="mobile" />
            </div>
          </nav>

          {/* Pinned to the bottom, where a thumb is. */}
          <Link
            href={quizHref}
            className="group mt-4 flex min-h-[54px] items-center justify-center gap-2 rounded-koos bg-accent px-6 text-base font-semibold text-on-accent no-underline shadow-koos-cta transition-colors hover:bg-accent-hover"
          >
            <span>{ui.nav.quizCta}</span>
            <ButtonArrow />
          </Link>
        </div>
      </dialog>
    </header>
  )
}

function ChevronDown({ rotated }: { rotated: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={[
        'h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none',
        rotated ? 'rotate-180' : '',
      ].join(' ')}
      fill="none"
    >
      <path
        d="M4 6.25L8 10.25L12 6.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
