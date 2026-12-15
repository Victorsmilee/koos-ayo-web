'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import {
  LOCALE_CONFIG,
  LOCALES,
  localePath,
  stripLocalePrefix,
  type Locale,
} from '@/lib/i18n'
import { getUiDictionary } from '@/lib/locales/ui'
import { useLocale } from './locale-provider'

/**
 * Language selector with zero country flags (native language names only).
 *
 * Variants:
 * - desktop: compact header dropdown with SSR-rendered <a href> links for crawlers
 * - mobile: expandable section inside the native mobile <dialog> menu
 * - quiz: compact switcher inside the pattern check top bar supporting onBeforeSwitch
 */
export default function LanguageSelector({
  variant = 'desktop',
  onBeforeSwitch,
}: {
  variant?: 'desktop' | 'mobile' | 'quiz'
  onBeforeSwitch?: () => void
}) {
  const { locale, pseudo, switchLocale } = useLocale()
  const dict = getUiDictionary(locale, pseudo)
  const pathname = usePathname() || '/'
  const { path: rest } = stripLocalePrefix(pathname)
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const panelId = useId()

  useEffect(() => {
    if (!open || variant === 'mobile') return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open, variant])

  function handleSelect(e: React.MouseEvent<HTMLAnchorElement>, target: Locale) {
    e.preventDefault()
    setOpen(false)
    if (target === locale) return
    switchLocale(target, {
      source: variant === 'quiz' ? 'quiz' : variant === 'mobile' ? 'mobile' : 'header',
      onBeforeNavigate: onBeforeSwitch,
    })
  }

  const currentInfo = LOCALE_CONFIG[locale]

  if (variant === 'mobile') {
    return (
      <div className="border-t border-line pt-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-[50px] w-full items-center justify-between px-2 text-left text-base font-medium text-ink transition-colors hover:text-accent"
        >
          <span className="inline-flex items-center gap-2.5">
            <GlobeIcon />
            <span>{dict.language.selectorLabel}</span>
            <span className="text-sm font-normal text-muted">
              {currentInfo.nativeName}
            </span>
          </span>
          <ChevronIcon rotated={open} />
        </button>

        {open && (
          <ul id={panelId} className="mt-1 grid grid-cols-2 gap-1.5 pb-2 pl-2 pr-1">
            {LOCALES.map((code) => {
              const info = LOCALE_CONFIG[code]
              const active = code === locale
              const href = localePath(code, rest)
              return (
                <li key={code}>
                  <a
                    href={href}
                    hrefLang={info.bcp47}
                    lang={info.bcp47}
                    aria-current={active ? 'true' : undefined}
                    onClick={(e) => handleSelect(e, code)}
                    className={[
                      'flex min-h-[44px] flex-col justify-center rounded-koos border px-3 py-2 no-underline transition-colors',
                      active
                        ? 'border-accent bg-accent-soft text-accent'
                        : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-raised',
                    ].join(' ')}
                  >
                    <span className="text-sm font-semibold leading-tight">
                      {info.nativeName}
                    </span>
                    <span className="mt-0.5 text-[11px] text-muted">
                      {info.shortCode}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${dict.language.selectorLabel}: ${currentInfo.nativeName}`}
        data-testid={variant === 'quiz' ? 'quiz-language-selector' : 'header-language-selector'}
        onClick={() => setOpen((v) => !v)}
        className={[
          'inline-flex items-center gap-1.5 whitespace-nowrap rounded-koos border border-line bg-raised text-ink transition-colors hover:border-line-strong hover:text-accent',
          variant === 'quiz'
            ? 'min-h-[38px] px-2.5 text-xs font-semibold'
            : 'min-h-[42px] px-3 text-xs font-semibold shadow-koos-card',
        ].join(' ')}
      >
        <GlobeIcon />
        <span>{currentInfo.shortCode}</span>
        <ChevronIcon rotated={open} />
      </button>

      {/* Always in DOM so search & AI crawlers discover all language editions */}
      <div
        id={panelId}
        role="region"
        aria-label={dict.language.menuHeading}
        className={[
          'absolute right-0 top-full z-50 mt-2 w-60 rounded-koos-lg border border-line bg-surface p-2 shadow-koos-media transition-[opacity,transform,visibility] duration-150 ease-koos motion-reduce:transition-none',
          open
            ? 'visible translate-y-0 opacity-100 pointer-events-auto'
            : 'invisible translate-y-1 opacity-0 pointer-events-none',
        ].join(' ')}
      >
        <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-semibold uppercase tracking-eyebrow text-muted">
          {dict.language.menuHeading}
        </p>
        <ul className="space-y-0.5">
          {LOCALES.map((code) => {
            const info = LOCALE_CONFIG[code]
            const active = code === locale
            const href = localePath(code, rest)
            return (
              <li key={code}>
                <a
                  href={href}
                  hrefLang={info.bcp47}
                  lang={info.bcp47}
                  aria-current={active ? 'true' : undefined}
                  onClick={(e) => handleSelect(e, code)}
                  className={[
                    'flex min-h-[40px] items-center justify-between gap-2 rounded-koos px-2.5 py-1.5 no-underline transition-colors',
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'text-ink hover:bg-raised',
                  ].join(' ')}
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-tight">
                      {info.nativeName}
                    </span>
                    <span className="block text-[11px] text-muted">
                      {info.releaseTier === 'tier2'
                        ? dict.language.tier2Badge
                        : dict.language.tier1Badge}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-semibold tabular-nums text-muted">
                    {active ? '✓' : info.shortCode}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function GlobeIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
    >
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M2.8 10h14.4M10 2.5c2.2 2.2 3.3 4.7 3.3 7.5s-1.1 5.3-3.3 7.5M10 2.5C7.8 4.7 6.7 7.2 6.7 10s1.1 5.3 3.3 7.5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  )
}

function ChevronIcon({ rotated }: { rotated: boolean }) {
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
