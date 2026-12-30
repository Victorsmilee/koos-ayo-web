/**
 * The plan a visitor picked on /pricing, carried through the pattern check to
 * sign-up on app.koos-ayo.com. Product Owner request, 29 Dec 2026: whichever
 * plan card someone clicks, that plan must still be the one in front of them
 * when their account opens.
 *
 * It travels in the URL only: `?plan=soul&period=yearly` on the quiz, then
 * as the sign-in page's `next`, which every sign-in route already preserves
 * (magic link, Google, password, terms, two-factor). The app reads the same
 * two names on Plan & Billing and offers the plan to confirm; nothing is
 * chosen or charged on the person's behalf. The app's side of this contract
 * is `apps/app/src/lib/account/plan-link.ts` in the private repository.
 */
import { BILLING_PERIODS, PLAN_ORDER, type BillingPeriod, type PlanId } from '@/lib/plans'

export const PLAN_PARAM = 'plan'
export const PERIOD_PARAM = 'period'

/** Where the app shows Plan & Billing. A same-origin path, as `next` must be. */
export const APP_PLAN_PATH = '/account?section=billing'

export interface PlanLink {
  plan: PlanId
  period: BillingPeriod
}

/** A plan and period from a query string, or null if either is not real. */
export function readPlanLink(search: string | URLSearchParams): PlanLink | null {
  const params = typeof search === 'string' ? new URLSearchParams(search) : search
  const plan = params.get(PLAN_PARAM)
  const period = params.get(PERIOD_PARAM) ?? 'monthly'
  if (!(PLAN_ORDER as readonly string[]).includes(plan ?? '')) return null
  if (!(BILLING_PERIODS as readonly string[]).includes(period)) return null
  return { plan: plan as PlanId, period: period as BillingPeriod }
}

/** The pattern check link a plan card sends someone to. */
export function hrefWithPlan(href: string, link: PlanLink): string {
  const sep = href.includes('?') ? '&' : '?'
  return `${href}${sep}${PLAN_PARAM}=${link.plan}&${PERIOD_PARAM}=${link.period}`
}

/**
 * The `next` the sign-in page should open after sign-up, or null. Free is
 * what every account starts on, so it needs no page of its own: the person
 * goes to their home as before.
 */
export function appNextForPlan(link: PlanLink | null): string | null {
  if (link === null || link.plan === 'free') return null
  return `${APP_PLAN_PATH}&${PLAN_PARAM}=${link.plan}&${PERIOD_PARAM}=${link.period}`
}
