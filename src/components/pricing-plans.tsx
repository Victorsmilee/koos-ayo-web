'use client'

import { useState } from 'react'
import { CTA } from '@/components/ui/button'
import { hrefWithPlan } from '@/lib/plan-link'
import {
  BILLING_PERIODS,
  FOUNDING_OFFER,
  MOST_POPULAR_PLAN,
  foundingPriceCents,
  PLAN_ORDER,
  PLANS,
  bestYearlySavingPercent,
  formatPrice,
  foundingOfferLine,
  type BillingPeriod,
  type PlanId,
} from '@/lib/plans'

/**
 * The three plans, Free, Plus, Soul, in that order, with a Monthly/Yearly
 * toggle (Product Owner decision, 28 Dec 2026). Every price and every
 * "includes" line comes from `src/lib/plans.ts`, which the signed-in app
 * copies, so the two cannot quote different numbers.
 *
 * The toggle is two real radio buttons, `sr-only`, behind drawn labels: the
 * house pattern for a choice, so a keyboard and a screen reader get a real
 * radio group rather than two buttons pretending to be one.
 */

const STATUS: Record<PlanId, string> = {
  free: 'Pattern check available today',
  plus: 'Planned · free to test during early access',
  soul: 'Planned · free to test during early access',
}

const PERIOD_LABEL: Record<BillingPeriod, string> = {
  monthly: 'Monthly',
  yearly: 'Yearly',
}

export default function PricingPlans({
  ctaHref,
  ctaLabel,
}: {
  ctaHref: string
  ctaLabel: string
}) {
  const [period, setPeriod] = useState<BillingPeriod>('monthly')
  const saving = bestYearlySavingPercent()

  return (
    <div>
      <div className="flex justify-center">
        <div
          role="radiogroup"
          aria-label="Billing period"
          className="inline-flex rounded-full border border-line bg-surface p-1"
        >
          {BILLING_PERIODS.map((p) => {
            const checked = period === p
            return (
              <label
                key={p}
                className={[
                  'relative inline-flex min-h-[52px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors',
                  'has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                  checked ? 'bg-accent text-on-accent' : 'text-ink hover:text-accent',
                ].join(' ')}
              >
                <input
                  type="radio"
                  name="billing-period"
                  value={p}
                  checked={checked}
                  onChange={() => setPeriod(p)}
                  className="sr-only"
                />
                {PERIOD_LABEL[p]}
                {p === 'yearly' && saving > 0 ? (
                  <span className="text-xs font-medium opacity-90">
                    Save up to {saving}%
                  </span>
                ) : null}
              </label>
            )
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {PLAN_ORDER.map((id) => {
          const plan = PLANS[id]
          const cents = plan.priceCents[period]
          // The badge and the highlight follow MOST_POPULAR_PLAN; the founding
          // price shows on every plan that has one, monthly only.
          const highlight = id === MOST_POPULAR_PLAN
          const founding =
            period === FOUNDING_OFFER.period ? foundingPriceCents(id) : null
          return (
            <div
              key={id}
              data-plan={id}
              className={[
                'relative flex flex-col justify-between rounded-koos-lg border p-7 shadow-koos-card sm:p-8',
                highlight ? 'border-accent/60 bg-accent-soft' : 'border-line bg-surface',
              ].join(' ')}
            >
              {highlight ? (
                <span
                  data-testid="most-popular"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-xs font-semibold text-on-accent"
                >
                  Most popular
                </span>
              ) : null}
              <div>
                <p
                  className={[
                    'text-xs font-semibold uppercase tracking-eyebrow',
                    highlight ? 'text-accent' : 'text-muted',
                  ].join(' ')}
                >
                  {STATUS[id]}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {plan.name}
                </h2>
                <p
                  className="mt-4 flex flex-wrap items-baseline gap-x-2 font-serif text-3xl font-medium text-ink tabular-nums"
                  data-testid="plan-price"
                >
                  {founding !== null ? (
                    <>
                      <span>{formatPrice(founding)}</span>
                      <s className="font-sans text-lg font-normal text-muted">
                        <span className="sr-only">normally </span>
                        {formatPrice(cents)}
                      </s>
                    </>
                  ) : (
                    formatPrice(cents)
                  )}
                  {cents > 0 ? (
                    <span className="ml-1 font-sans text-sm font-normal text-muted">
                      / {period === 'monthly' ? 'month' : 'year'}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {cents === 0
                    ? 'No card required, no time limit'
                    : period === 'yearly'
                      ? `${formatPrice(Math.round(cents / 12))} a month, billed yearly`
                      : 'Billed monthly, cancel any time'}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-ink">
                  {plan.summary}
                </p>
                {foundingPriceCents(id) !== null ? (
                  <p
                    data-testid="founding-line"
                    className="mt-4 rounded-koos border border-accent/40 bg-surface px-4 py-3 text-xs leading-relaxed text-ink"
                  >
                    {foundingOfferLine(id)}
                  </p>
                ) : null}
                <ul className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm leading-relaxed text-ink">
                  {plan.includes.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <IncludedMark />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <CTA
                  href={hrefWithPlan(ctaHref, { plan: id, period })}
                  tone={highlight ? 'primary' : 'secondary'}
                  className="w-full"
                >
                  {ctaLabel}
                </CTA>
              </div>
            </div>
          )
        })}
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        Prices include VAT. Each plan includes a monthly AI allowance, listed
        on its card. Nothing is charged during early access.
      </p>
    </div>
  )
}

/**
 * A check in a filled accent circle, in place of the middle dot the list
 * had. Product Owner request, 29 Dec 2026: the dot was too faint to read as
 * a bullet at all. The circle is `accent` behind an `on-accent` tick, the
 * pair the brand already uses for filled controls, so it holds its contrast
 * in dark mode too. The same mark is in the app's Plan & Billing.
 */
function IncludedMark() {
  return (
    <span
      aria-hidden="true"
      data-testid="included-mark"
      className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-accent text-on-accent"
    >
      <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 6.2 5 8.5 9.5 3.5" />
      </svg>
    </span>
  )
}
