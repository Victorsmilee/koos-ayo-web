import { expect, test } from '@playwright/test'
import { PLAN_ORDER, PLANS, formatPrice } from '../src/lib/plans'

/**
 * The pricing page, Product Owner decision of 28 Dec 2026: Free, Plus, Soul
 * in that order, and a Monthly/Yearly toggle that changes every paid price.
 * The expected numbers are read from `src/lib/plans.ts`, never typed here,
 * so this proves the page shows the price list rather than a second copy.
 */

test('plans appear Free, Plus, Soul, in that order', async ({ page }) => {
  await page.goto('/pricing')
  const names = await page.locator('[data-plan] h2').allInnerTexts()
  expect(names).toEqual(PLAN_ORDER.map((id) => PLANS[id].name))
})

test('the toggle switches every paid plan between monthly and yearly', async ({ page }) => {
  await page.goto('/pricing')
  const group = page.getByRole('radiogroup', { name: 'Billing period' })
  await expect(group.getByRole('radio', { name: /Monthly/ })).toBeChecked()

  for (const period of ['monthly', 'yearly'] as const) {
    if (period === 'yearly') await group.getByText('Yearly').click()
    await expect(group.getByRole('radio', { name: new RegExp(period, 'i') })).toBeChecked()
    for (const id of PLAN_ORDER) {
      const card = page.locator(`[data-plan="${id}"]`)
      await expect(card.locator('p.font-serif').first()).toContainText(
        formatPrice(PLANS[id].priceCents[period]),
      )
    }
  }
})

test('the founding offer sits on the Plus card with its 90 days and its price after', async ({
  page,
}) => {
  await page.goto('/pricing')
  const plus = page.locator('[data-plan="plus"]')
  await expect(plus).toContainText('Founding offer')
  await expect(plus).toContainText('first 90 days')
  await expect(plus).toContainText(`then ${formatPrice(PLANS.plus.priceCents.monthly)} a month`)
})

test('the home page quotes the same prices as the price list', async ({ page }) => {
  await page.goto('/')
  for (const id of PLAN_ORDER) {
    await expect(page.getByText(formatPrice(PLANS[id].priceCents.monthly), { exact: false }).first()).toBeVisible()
  }
  await expect(page.getByText(formatPrice(PLANS.plus.priceCents.yearly), { exact: false }).first()).toBeVisible()
})
