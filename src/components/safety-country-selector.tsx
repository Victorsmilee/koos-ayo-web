'use client'

import { useState } from 'react'
import type { PagesDictionary } from '@/lib/locales/pages'

/**
 * Country-agnostic safety helpline selector.
 *
 * Language never implies a country (for example, Spanish is spoken in 20+
 * countries, Yoruba across Nigeria, Benin, the UK, and North America). Visitors
 * explicitly choose where they live or open the worldwide Find A Helpline
 * directory. Nothing selected here is ever saved or transmitted.
 */
export default function SafetyCountrySelector({
  copy,
}: {
  copy: PagesDictionary['safety']
}) {
  const [selectedCode, setSelectedCode] = useState<string>('global')
  const current =
    copy.countries.find((c) => c.code === selectedCode) ?? copy.countries[0]

  return (
    <div className="rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
        {copy.selectorEyebrow}
      </p>
      <h2 className="mt-2 font-serif text-2xl font-medium leading-tight text-ink">
        {copy.selectorHeading}
      </h2>
      <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">
        {copy.selectorIntro}
      </p>

      <div className="mt-5 max-w-sm">
        <label
          htmlFor="safety-country-select"
          className="block text-xs font-semibold uppercase tracking-eyebrow text-ink"
        >
          {copy.selectorLabel}
        </label>
        {/* The arrow is ours and the field reserves room for it.
            A native select draws its own arrow inside the content box, so at
            390px "International directory (Find A Helpline)" ran underneath it
            and read as "...Find A Helpli". `appearance-none` plus `pr-10`
            gives the label a lane of its own and matches the chevron the
            language selector already uses. */}
        <div className="relative mt-2">
          <select
            id="safety-country-select"
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="min-h-[46px] w-full appearance-none rounded-koos border border-control-line bg-raised pl-3.5 pr-10 text-sm font-medium text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
          >
            {copy.countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.label}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 16 16"
            aria-hidden="true"
            fill="none"
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          >
            <path
              d="M4 6.25L8 10.25L12 6.25"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <div className="rounded-koos border border-line bg-raised p-4">
          <dt className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
            {copy.emergencyLabel}
          </dt>
          <dd className="mt-1.5 font-serif text-xl font-medium text-ink">
            {current.emergency}
          </dd>
        </div>
        <div className="rounded-koos border border-accent/40 bg-accent-soft p-4">
          <dt className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
            {copy.helplineLabel}
          </dt>
          <dd className="mt-1.5 text-base font-semibold text-ink">
            {current.helplineName}
          </dd>
          <dd className="mt-1 font-serif text-lg font-medium text-accent">
            {current.helplineNumber}
          </dd>
          <dd className="mt-1 text-xs leading-relaxed text-muted">
            {current.helplineNote}
          </dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        {copy.globalDirectoryNote}
      </p>
    </div>
  )
}
