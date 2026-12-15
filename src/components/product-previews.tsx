'use client'

import { useState } from 'react'
import { getHomeDictionary } from '@/lib/locales/home'
import { useLocale } from './locale-provider'

type PreviewId = 'challenge' | 'twoTruths' | 'speak'

const WAVE_BARS = [18, 34, 24, 46, 58, 32, 48, 64, 42, 28, 52, 38, 22, 44, 30, 18]

/**
 * Calm, interactive visual previews of three KooS differentiators.
 *
 * Every sentence stays strictly in the planned/conditional mood so unbuilt
 * capabilities are never presented as shipped features. Zero looping CSS
 * animations and zero third-party embeds.
 */
export default function ProductPreviews() {
  const { locale, pseudo } = useLocale()
  const tabs = getHomeDictionary(locale, pseudo).diffTabs
  const [active, setActive] = useState<PreviewId>('challenge')

  const items: readonly { id: PreviewId; data: typeof tabs.challenge }[] = [
    { id: 'challenge', data: tabs.challenge },
    { id: 'twoTruths', data: tabs.twoTruths },
    { id: 'speak', data: tabs.speak },
  ]

  const current = items.find((i) => i.id === active) ?? items[0]

  return (
    <div className="mt-10 rounded-koos-lg border border-line bg-raised p-5 shadow-koos-card sm:p-8">
      <div
        role="tablist"
        aria-label="Planned KooS experience previews"
        className="flex flex-wrap gap-2 border-b border-line pb-5"
      >
        {items.map((item) => {
          const selected = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`preview-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`preview-panel-${item.id}`}
              onClick={() => setActive(item.id)}
              className={[
                'min-h-[44px] rounded-koos border px-4 py-2 text-left text-sm font-semibold transition-colors duration-150',
                selected
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-line bg-surface text-ink hover:border-line-strong hover:text-accent',
              ].join(' ')}
            >
              {item.data.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`preview-panel-${current.id}`}
        aria-labelledby={`preview-tab-${current.id}`}
        className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center"
      >
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
            {current.data.kicker}
          </p>
          <h3 className="mt-3 font-serif text-2xl font-medium leading-tight text-ink">
            {current.data.title}
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            {current.data.body}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            {tabs.footnote}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-koos-lg border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3 text-xs font-medium text-muted">
              <span className="font-semibold text-ink">{current.data.label}</span>
              <span aria-hidden="true">KooS</span>
            </div>

            {active === 'speak' && (
              <div
                className="mt-5 flex items-end justify-center gap-1.5 py-3"
                aria-hidden="true"
              >
                {WAVE_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 rounded-full bg-accent/70"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
            )}

            <div
              className={
                active === 'twoTruths'
                  ? 'mt-4 grid gap-4 sm:grid-cols-2'
                  : 'mt-4 space-y-4'
              }
            >
              <div className="rounded-koos border border-line bg-raised p-4">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                  {current.data.draftLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {current.data.draftText}
                </p>
              </div>
              <div className="rounded-koos border border-accent/40 bg-accent-soft p-4">
                <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
                  {current.data.promptLabel}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {current.data.promptText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
