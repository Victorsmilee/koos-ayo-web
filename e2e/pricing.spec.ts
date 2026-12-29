import { expect, test } from '@playwright/test'
import {
  MOST_POPULAR_PLAN,
  PLAN_ORDER,
  PLANS,
  formatPrice,
  foundingPlans,
  foundingPriceCents,
} from '../src/lib/plans'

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

test('Plus and Soul show the founding price with the normal price struck out, and Soul is most popular', async ({
  page,
}) => {
  // Product Owner, 29 Dec 2026: Plus 4.99 instead of 7.99, Soul 8.99 instead
  // of 12.99, the founding line under both, "Most popular" on Soul only.
  await page.goto('/pricing')
  for (const id of foundingPlans()) {
    const card = page.locator(`[data-plan="${id}"]`)
    const price = card.getByTestId('plan-price')
    await expect(price).toContainText(formatPrice(foundingPriceCents(id)!))
    await expect(price.locator('s')).toHaveText(`normally ${formatPrice(PLANS[id].priceCents.monthly)}`)
    await expect(card.getByTestId('founding-line')).toContainText('first 90 days')
    await expect(card.getByTestId('founding-line')).toContainText(
      `then ${formatPrice(PLANS[id].priceCents.monthly)} a month`,
    )
  }
  await expect(page.getByTestId('most-popular')).toHaveCount(1)
  await expect(page.locator(`[data-plan="${MOST_POPULAR_PLAN}"]`).getByTestId('most-popular')).toHaveText('Most popular')
  await expect(page.locator('[data-plan="free"] s')).toHaveCount(0)

  // The founding price is monthly only: the yearly view strikes nothing out.
  await page.getByRole('radiogroup', { name: 'Billing period' }).getByText('Yearly').click()
  await expect(page.locator('[data-plan] s')).toHaveCount(0)
})

test('the home page quotes the same prices as the price list', async ({ page }) => {
  await page.goto('/')
  for (const id of PLAN_ORDER) {
    await expect(page.getByText(formatPrice(PLANS[id].priceCents.monthly), { exact: false }).first()).toBeVisible()
  }
  await expect(page.getByText(formatPrice(PLANS.plus.priceCents.yearly), { exact: false }).first()).toBeVisible()
})

test('each card sends its own plan and period to the pattern check', async ({ page }) => {
  // Product Owner request, 29 Dec 2026: the plan someone clicks is held all
  // the way to sign-up. Every card used to send the same bare link.
  await page.goto('/pricing')
  for (const period of ['monthly', 'yearly'] as const) {
    if (period === 'yearly') await page.getByRole('radiogroup', { name: 'Billing period' }).getByText('Yearly').click()
    for (const id of PLAN_ORDER) {
      const href = await page.locator(`[data-plan="${id}"] a`).last().getAttribute('href')
      expect(href, `${id} ${period}`).toMatch(new RegExp(`/your-pattern\\?plan=${id}&period=${period}$`))
    }
  }
})

test('clicking Soul lands on the pattern check holding Soul', async ({ page }) => {
  await page.goto('/pricing')
  await page.locator('[data-plan="soul"] a').last().click()
  await expect(page).toHaveURL(/\/your-pattern\?plan=soul&period=monthly$/)
  await expect(page.getByRole('button', { name: 'I agree, start' })).toBeVisible()
})

test('every included line has a visible check mark', async ({ page }) => {
  // The middle dot was too faint to read as a bullet (29 Dec 2026).
  await page.goto('/pricing')
  for (const id of PLAN_ORDER) {
    const card = page.locator(`[data-plan="${id}"]`)
    const marks = card.getByTestId('included-mark')
    await expect(marks).toHaveCount(PLANS[id].includes.length)
    const box = await marks.first().boundingBox()
    expect(box && box.width >= 16 && box.height >= 16, 'the mark is large enough to see').toBe(true)
  }
})

