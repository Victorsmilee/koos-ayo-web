import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { APP_PLAN_PATH, PERIOD_PARAM, PLAN_PARAM, appNextForPlan, hrefWithPlan, readPlanLink } from '../src/lib/plan-link'
import { BILLING_PERIODS, PLAN_ORDER } from '../src/lib/plans'

// Product Owner request, 29 Dec 2026: the plan card someone clicks on
// /pricing is still the plan in front of them when their account opens.

test('every real plan and period round-trips through a card link', () => {
  for (const plan of PLAN_ORDER) {
    for (const period of BILLING_PERIODS) {
      const href = hrefWithPlan('/your-pattern', { plan, period })
      assert.deepEqual(readPlanLink(href.split('?')[1]), { plan, period })
    }
  }
  assert.equal(hrefWithPlan('/de/your-pattern?v=a', { plan: 'plus', period: 'yearly' }), '/de/your-pattern?v=a&plan=plus&period=yearly')
})

test('a made-up plan or period is ignored, and a missing period means monthly', () => {
  assert.equal(readPlanLink('plan=gold'), null)
  assert.equal(readPlanLink('plan=plus&period=weekly'), null)
  assert.equal(readPlanLink(''), null)
  assert.deepEqual(readPlanLink('plan=soul'), { plan: 'soul', period: 'monthly' })
})

test('a paid plan opens Plan & Billing after sign-up; Free and no plan change nothing', () => {
  assert.equal(appNextForPlan({ plan: 'soul', period: 'yearly' }), '/account?section=billing&plan=soul&period=yearly')
  assert.equal(appNextForPlan({ plan: 'free', period: 'monthly' }), null)
  assert.equal(appNextForPlan(null), null)
  // `next` must be a same-origin path, or the app's sign-in refuses it.
  assert.ok(APP_PLAN_PATH.startsWith('/') && !APP_PLAN_PATH.startsWith('//'))
})

test('the names match what the app reads', () => {
  // The app's half of this contract, in the private repository, reads these
  // exact names from the same address. Changing one side breaks the other.
  assert.equal(PLAN_PARAM, 'plan')
  assert.equal(PERIOD_PARAM, 'period')
  assert.equal(APP_PLAN_PATH, '/account?section=billing')
})

test('the pricing cards and the quiz both use the helper, not a link of their own', () => {
  const cards = readFileSync(join(__dirname, '..', 'src/components/pricing-plans.tsx'), 'utf8')
  assert.match(cards, /href=\{hrefWithPlan\(ctaHref, \{ plan: id, period \}\)\}/)
  const quiz = readFileSync(join(__dirname, '..', 'src/app/your-pattern/quiz-client.tsx'), 'utf8')
  assert.match(quiz, /appNextForPlan\(planLink\)/)
  assert.match(quiz, /readPlanLink\(params\)/)
})
