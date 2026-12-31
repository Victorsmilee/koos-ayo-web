/**
 * KooS plans and prices: the one place they are written down.
 *
 * Product Owner decision, 28 Dec 2026: three plans, shown in this order on
 * every surface, Free, then Plus, then Soul. Each paid plan is sold monthly
 * or yearly, chosen with a toggle. Prices are euros, VAT included, because
 * the buyers are consumers and an EU consumer price must include VAT.
 *
 * This is the CANONICAL copy. `apps/app/src/lib/plans.ts` in the private
 * repository `koos-ayo` is a deliberate copy for the signed-in app, the same
 * arrangement as `operator.ts`: two deployed apps, one price list. Change
 * both in the same pass, or the website and the app quote two prices.
 *
 * What a plan includes is written as nouns, never as "KooS does X": the
 * website may not claim in the present tense what is not live, and
 * `scripts/check-claims.py` reads this file for that reason.
 *
 * Every tool is open on every plan (Product Owner decision, 30 Dec 2026).
 * Plus and Soul sell more use and more voice time, so no line on a plan names
 * something the plan below already includes (audit F-22, 30 Dec 2026).
 */

export type PlanId = 'free' | 'plus' | 'soul'
export type BillingPeriod = 'monthly' | 'yearly'

export const PLAN_ORDER: readonly PlanId[] = ['free', 'plus', 'soul']
export const BILLING_PERIODS: readonly BillingPeriod[] = ['monthly', 'yearly']
export const PLAN_CURRENCY = 'EUR'

/**
 * THE MONTHLY AI ALLOWANCES. Product Owner decision, 29 Dec 2026.
 *
 * Every AI feature is a paid model call, so every plan carries a count of
 * each, reset on the first of each calendar month (UTC). The numbers are set
 * so that a member who uses everything to the cap still costs less in AI than
 * the plan brings in after VAT and card fees, yearly plans included. "Fair
 * use" with no number could not promise that.
 *
 * Soul on Free and Plus is the one conversation to try, counted in replies so
 * a conversation cannot run without end. The app enforces these on the
 * server (`apps/app/src/lib/usage/`); the website only states them.
 */
export type AiFeature = 'reaction_interrupt' | 'before_you_send' | 'assistant' | 'soul'
export const AI_FEATURES: readonly AiFeature[] = [
  'reaction_interrupt',
  'before_you_send',
  'assistant',
  'soul',
]

export const ALLOWANCES: Record<PlanId, Record<AiFeature, number>> = {
  free: { reaction_interrupt: 2, before_you_send: 2, assistant: 5, soul: 10 },
  plus: { reaction_interrupt: 10, before_you_send: 20, assistant: 100, soul: 10 },
  soul: { reaction_interrupt: 15, before_you_send: 25, assistant: 100, soul: 120 },
}

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`
}

/** "2 Reaction Interrupts, 2 Before You Sends and 5 assistant messages a month". */
export function allowanceLine(id: PlanId): string {
  const a = ALLOWANCES[id]
  return (
    `${plural(a.reaction_interrupt, 'Reaction Interrupt', 'Reaction Interrupts')}, ` +
    `${plural(a.before_you_send, 'Before You Send', 'Before You Sends')} and ` +
    `${plural(a.assistant, 'assistant message', 'assistant messages')} a month`
  )
}

/** How much more a plan gives than the one below, from the allowances. */
export function timesMoreLine(id: PlanId, below: PlanId): string {
  const times = (f: AiFeature) => Math.floor(ALLOWANCES[id][f] / ALLOWANCES[below][f])
  return (
    `${times('reaction_interrupt')} times the Reaction Interrupts and ` +
    `${times('before_you_send')} times the Before You Sends of ${below === 'free' ? 'Free' : 'Plus'}`
  )
}

/** Soul's monthly replies as conversations the length of the one to try. */
export function soulConversations(id: PlanId): number {
  return Math.floor(ALLOWANCES[id].soul / ALLOWANCES.free.soul)
}

export interface Plan {
  id: PlanId
  name: string
  /** Price in euro cents, VAT included. Free is 0 in both periods. */
  priceCents: Record<BillingPeriod, number>
  summary: string
  includes: readonly string[]
  /** What the plan includes of each AI feature in a calendar month. */
  allowances: Record<AiFeature, number>
  /** Soul conversations to try, for a plan that does not sell voice time. */
  soulTrialConversations: number
  soulVoice: boolean
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: 'free',
    name: 'KooS Free',
    priceCents: { monthly: 0, yearly: 0 },
    summary: 'Something real every month, with no card and no deadline.',
    includes: [
      'Every KooS tool, and the pattern check',
      allowanceLine('free'),
      'Challenge Me, Two Truths, Outcome Feedback and your Relationship Playbook',
      `One Soul conversation to try, up to ${ALLOWANCES.free.soul} replies`,
      'Safety resources, always',
      'Export or delete your data at any time',
    ],
    allowances: ALLOWANCES.free,
    soulTrialConversations: 1,
    soulVoice: false,
  },
  plus: {
    id: 'plus',
    name: 'KooS Plus',
    priceCents: { monthly: 799, yearly: 5999 },
    summary: 'The same tools as Free, with room for the moments that keep coming back.',
    includes: [
      'Everything in Free, with more of it every month',
      allowanceLine('plus'),
      timesMoreLine('plus', 'free'),
    ],
    allowances: ALLOWANCES.plus,
    soulTrialConversations: 1,
    soulVoice: false,
  },
  soul: {
    id: 'soul',
    name: 'KooS Soul',
    priceCents: { monthly: 1299, yearly: 9999 },
    summary: 'Everything in Plus, with time to talk things through with Soul.',
    includes: [
      'Everything in Plus, with more of it every month',
      allowanceLine('soul'),
      `${ALLOWANCES.soul.soul} spoken Soul replies a month`,
      `About ${soulConversations('soul')} Soul conversations a month, not one to try`,
    ],
    allowances: ALLOWANCES.soul,
    soulTrialConversations: 0,
    soulVoice: true,
  },
}

/**
 * The founding offer, Product Owner decisions of 28 and 29 Dec 2026: the
 * first 100 members to join within 6 months of launch pay the founding price
 * of the plan they choose for their first 90 days, then that plan's normal
 * monthly price. The 90 days run from the day each member joins, so someone
 * who joins in month 6 still gets all 90 of them, past the end of the window.
 *
 * From 29 Dec 2026 it covers Soul as well as Plus: Plus €4.99 instead of
 * €7.99, Soul €8.99 instead of €12.99. The 100 seats are ONE pool shared by
 * both plans, not 100 each. Monthly billing only.
 *
 * Before the 90 days end, a founding member gets two reminders, sent through
 * the payment provider (Stripe) and the app's own founding email.
 *
 * The launch date is not decided and is left empty rather than invented.
 * While it is empty the offer cannot be claimed. The app reads the launch
 * date from `FOUNDING_LAUNCH_DATE` so that it can move without a code change.
 */
export const FOUNDING_OFFER = {
  period: 'monthly' as BillingPeriod,
  /** The founding price a month, per plan that has one. */
  priceCents: { plus: 499, soul: 899 } as Partial<Record<PlanId, number>>,
  days: 90,
  /** One pool across every plan with a founding price. */
  seats: 100,
  /** [TEAM TO CONFIRM] ISO date of the paid launch. */
  launchDate: null as string | null,
  /** Months after launch the offer stays open to new members. */
  windowMonths: 6 as number | null,
}

/** The plans that have a founding price, in plan order. */
export function foundingPlans(): PlanId[] {
  return PLAN_ORDER.filter((id) => FOUNDING_OFFER.priceCents[id] !== undefined)
}

/** A plan's founding price a month, or null if it has none. */
export function foundingPriceCents(id: PlanId): number | null {
  return FOUNDING_OFFER.priceCents[id] ?? null
}

/** The plan that carries the "Most popular" badge. Product Owner, 29 Dec 2026. */
export const MOST_POPULAR_PLAN: PlanId = 'soul'

export function planRank(id: PlanId): number {
  return PLAN_ORDER.indexOf(id)
}

/** Whether moving from one plan to another is an upgrade or a downgrade. */
export function planChange(
  from: PlanId,
  to: PlanId,
): 'upgrade' | 'downgrade' | 'same' {
  const d = planRank(to) - planRank(from)
  return d > 0 ? 'upgrade' : d < 0 ? 'downgrade' : 'same'
}

/** What a year costs against twelve months, as a whole percentage. */
export function yearlySavingPercent(id: PlanId): number {
  const { monthly, yearly } = PLANS[id].priceCents
  if (monthly === 0) return 0
  return Math.round((1 - yearly / (monthly * 12)) * 100)
}

/** The largest yearly saving across the paid plans, for the toggle. */
export function bestYearlySavingPercent(): number {
  return Math.max(...PLAN_ORDER.map(yearlySavingPercent))
}

/** A price in the reader's number format: "€7.99", "7,99 €", "€0". */
export function formatPrice(cents: number, locale = 'en'): string {
  const whole = cents % 100 === 0
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: PLAN_CURRENCY,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(cents / 100)
}

/** A plan's founding offer in one sentence, with every number from above. */
export function foundingOfferLine(id: PlanId = 'plus', locale = 'en'): string {
  const founding = foundingPriceCents(id)
  if (founding === null) return ''
  const after = PLANS[id].priceCents[FOUNDING_OFFER.period]
  return (
    `Founding offer: ${formatPrice(founding, locale)} a month ` +
    `for your first ${FOUNDING_OFFER.days} days, then ` +
    `${formatPrice(after, locale)} a month. For the first ` +
    `${FOUNDING_OFFER.seats} members` +
    (FOUNDING_OFFER.windowMonths
      ? ` who join within ${FOUNDING_OFFER.windowMonths} months of launch.`
      : ' after launch.')
  )
}

/**
 * Whether the founding offer can be claimed now. Closed until the launch
 * date and window are decided, then open until the window ends or the
 * seats are gone, whichever comes first.
 */
export function foundingOfferOpen(now: Date, seatsTaken: number): boolean {
  const { launchDate, windowMonths, seats } = FOUNDING_OFFER
  if (!launchDate || windowMonths === null) return false
  const start = new Date(launchDate)
  if (Number.isNaN(start.getTime()) || now < start) return false
  const end = new Date(start)
  end.setUTCMonth(end.getUTCMonth() + windowMonths)
  return now < end && seatsTaken < seats
}

/** The last day of a founding member's 90 days, from the day they joined. */
export function foundingOfferEnds(joined: Date): Date {
  const end = new Date(joined)
  end.setUTCDate(end.getUTCDate() + FOUNDING_OFFER.days)
  return end
}
