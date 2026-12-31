import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  AI_FEATURES,
  ALLOWANCES,
  FOUNDING_OFFER,
  MOST_POPULAR_PLAN,
  foundingPlans,
  foundingPriceCents,
  PLAN_ORDER,
  PLANS,
  allowanceLine,
  timesMoreLine,
  soulConversations,
  foundingOfferEnds,
  foundingOfferLine,
  foundingOfferOpen,
  formatPrice,
  planChange,
  yearlySavingPercent,
} from '../src/lib/plans'

/*
 * The price list, Product Owner decision of 28 Dec 2026. These numbers are
 * asserted on purpose: a price is the one value in this file that must not
 * move without someone deciding it, and a test that fails is how a changed
 * price gets noticed. The app's copy, apps/app/src/lib/plans.ts in koos-ayo,
 * carries the same assertions.
 */

test('the order is Free, Plus, Soul', () => {
  assert.deepEqual(PLAN_ORDER, ['free', 'plus', 'soul'])
  assert.deepEqual(PLAN_ORDER.map((id) => PLANS[id].name), ['KooS Free', 'KooS Plus', 'KooS Soul'])
})

test('the decided prices, monthly and yearly, VAT included', () => {
  assert.deepEqual(PLANS.free.priceCents, { monthly: 0, yearly: 0 })
  assert.deepEqual(PLANS.plus.priceCents, { monthly: 799, yearly: 5999 })
  assert.deepEqual(PLANS.soul.priceCents, { monthly: 1299, yearly: 9999 })
})

test('every paid plan is cheaper by the year, and dearer the higher it sits', () => {
  for (const id of PLAN_ORDER.filter((p) => p !== 'free')) {
    assert.ok(yearlySavingPercent(id) > 0, id)
  }
  for (let i = 1; i < PLAN_ORDER.length; i++) {
    const lower = PLANS[PLAN_ORDER[i - 1]].priceCents
    const higher = PLANS[PLAN_ORDER[i]].priceCents
    assert.ok(higher.monthly > lower.monthly && higher.yearly > lower.yearly)
  }
})

test('Free and Plus both get a Soul conversation to try; only Soul has the voice', () => {
  assert.equal(PLANS.free.soulTrialConversations, 1)
  assert.equal(PLANS.plus.soulTrialConversations, 1)
  assert.deepEqual(PLAN_ORDER.filter((id) => PLANS[id].soulVoice), ['soul'])
})

test('the monthly AI allowances, Product Owner decision of 29 Dec 2026', () => {
  assert.deepEqual(ALLOWANCES.free, { reaction_interrupt: 2, before_you_send: 2, assistant: 5, soul: 10 })
  assert.deepEqual(ALLOWANCES.plus, { reaction_interrupt: 10, before_you_send: 20, assistant: 100, soul: 10 })
  assert.deepEqual(ALLOWANCES.soul, { reaction_interrupt: 15, before_you_send: 25, assistant: 100, soul: 120 })
})

test('a higher plan never includes less of anything than a lower one', () => {
  for (let i = 1; i < PLAN_ORDER.length; i++) {
    for (const f of AI_FEATURES) {
      assert.ok(ALLOWANCES[PLAN_ORDER[i]][f] >= ALLOWANCES[PLAN_ORDER[i - 1]][f], `${PLAN_ORDER[i]} ${f}`)
    }
  }
})

test('what each plan says it includes is the allowance it carries', () => {
  for (const id of PLAN_ORDER) {
    assert.equal(PLANS[id].allowances, ALLOWANCES[id])
    assert.ok(PLANS[id].includes.includes(allowanceLine(id)), id)
  }
  assert.equal(allowanceLine('free'), '2 Reaction Interrupts, 2 Before You Sends and 5 assistant messages a month')
  assert.ok(!PLAN_ORDER.some((id) => PLANS[id].includes.some((l) => /fair use/i.test(l))), 'a plan still says fair use')
})

test('moving up the list is an upgrade, down is a downgrade', () => {
  assert.equal(planChange('free', 'soul'), 'upgrade')
  assert.equal(planChange('soul', 'plus'), 'downgrade')
  assert.equal(planChange('plus', 'plus'), 'same')
})

test('the founding offer: Plus and Soul, one pool of 100 seats, 90 days, then the monthly price', () => {
  // Product Owner, 29 Dec 2026: Plus 4.99 instead of 7.99, Soul 8.99
  // instead of 12.99, the 100 seats shared, Soul carries "Most popular".
  assert.equal(FOUNDING_OFFER.seats, 100)
  assert.equal(FOUNDING_OFFER.days, 90)
  assert.equal(FOUNDING_OFFER.period, 'monthly')
  assert.deepEqual(foundingPlans(), ['plus', 'soul'])
  assert.equal(foundingPriceCents('plus'), 499)
  assert.equal(foundingPriceCents('soul'), 899)
  assert.equal(foundingPriceCents('free'), null)
  assert.equal(MOST_POPULAR_PLAN, 'soul')
  for (const id of foundingPlans()) {
    assert.ok(foundingPriceCents(id)! < PLANS[id].priceCents.monthly, `${id} founding is a discount`)
  }
  assert.match(foundingOfferLine(), /€4\.99 a month for your first 90 days, then €7\.99 a month/)
  assert.match(foundingOfferLine('plus'), /€4\.99 a month for your first 90 days, then €7\.99 a month/)
  assert.match(foundingOfferLine('soul'), /€8\.99 a month for your first 90 days, then €12\.99 a month/)
  assert.equal(foundingOfferLine('free'), '')
  const joined = new Date('2027-03-01T00:00:00Z')
  assert.equal(foundingOfferEnds(joined).toISOString().slice(0, 10), '2027-05-30')
})

test('the founding offer is open for 6 months after launch', () => {
  assert.equal(FOUNDING_OFFER.windowMonths, 6)
})

test('the founding offer stays closed until the launch date is decided', () => {
  // [TEAM TO CONFIRM]. Inventing it would open the offer.
  if (FOUNDING_OFFER.launchDate === null) {
    assert.equal(foundingOfferOpen(new Date(), 0), false)
  }
})

test('someone who joins in the last days of the window still gets all 90 days', () => {
  const saved = FOUNDING_OFFER.launchDate
  try {
    FOUNDING_OFFER.launchDate = '2027-02-01'
    const joined = new Date('2027-07-31T09:00:00Z')
    assert.equal(foundingOfferOpen(joined, 50), true, 'still inside 6 months')
    assert.equal(foundingOfferOpen(new Date('2027-08-01T00:00:00Z'), 50), false, 'window over')
    assert.equal(foundingOfferEnds(joined).toISOString().slice(0, 10), '2027-10-29')
  } finally {
    FOUNDING_OFFER.launchDate = saved
  }
})

test('a price reads in the visitor\'s number format', () => {
  assert.equal(formatPrice(799, 'en'), '€7.99')
  assert.equal(formatPrice(0, 'en'), '€0')
  assert.match(formatPrice(5999, 'es'), /^59,99\s€$/)
})

test('once decided, the offer closes at the end of the window or the 100th seat', () => {
  const saved = { launchDate: FOUNDING_OFFER.launchDate, windowMonths: FOUNDING_OFFER.windowMonths }
  try {
    FOUNDING_OFFER.launchDate = '2027-02-01'
    FOUNDING_OFFER.windowMonths = 3
    assert.equal(foundingOfferOpen(new Date('2027-01-31T12:00:00Z'), 0), false, 'before launch')
    assert.equal(foundingOfferOpen(new Date('2027-02-01T00:00:00Z'), 0), true, 'launch day')
    assert.equal(foundingOfferOpen(new Date('2027-04-30T23:00:00Z'), 99), true, 'last seat')
    assert.equal(foundingOfferOpen(new Date('2027-04-30T23:00:00Z'), 100), false, 'seats gone')
    assert.equal(foundingOfferOpen(new Date('2027-05-01T00:00:00Z'), 0), false, 'window over')
  } finally {
    Object.assign(FOUNDING_OFFER, saved)
  }
})


/*
 * Audit F-22, 30 Dec 2026. Plus listed Reaction Interrupt, Before You Send,
 * Challenge Me, Two Truths, Outcome Feedback, the Playbook and a Soul trial
 * as what it adds. Free has every one of them.
 */
test('no line on a plan names something the plan below already includes', () => {
  const tools = /Challenge Me|Two Truths|Outcome Feedback|Playbook|to try, up to|three voices|Safety resources/
  for (const id of ['plus', 'soul'] as const) {
    for (const line of PLANS[id].includes) assert.ok(!tools.test(line), `${id}: ${line}`)
  }
  for (const tool of ['Challenge Me', 'Two Truths', 'Outcome Feedback', 'Relationship Playbook']) {
    assert.ok(PLANS.free.includes.some((l) => l.includes(tool)), `Free does not say it has ${tool}`)
  }
  assert.ok(PLANS.plus.includes.includes(timesMoreLine('plus', 'free')))
  assert.ok(PLANS.soul.includes.includes(`About ${soulConversations('soul')} Soul conversations a month, not one to try`))
})
