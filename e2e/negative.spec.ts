import { expect, test } from '@playwright/test'
import { indexableRoutes } from '../src/lib/nav'
import {
  QUIZ,
  SOLO_QUESTIONS,
  SOLO_STATUSES,
  TOTAL_QUESTIONS,
  TOTAL_SOLO_QUESTIONS,
} from '../src/lib/quiz'

/**
 * Negative flows, boundary conditions, layout overflow guards, and offline
 * resilience. Ensures bad routes, hasty clicks, branch changes, and failed
 * background saves never break or strand a visitor.
 */

test('unknown routes return HTTP 404 without leaking stack traces', async ({
  page,
}) => {
  for (const badPath of ['/does-not-exist-koos', '/your-pattern/nonexistent']) {
    const res = await page.goto(badPath)
    expect(res?.status(), `${badPath} should return 404`).toBe(404)
    const body = await page.locator('body').innerText()
    expect(body).not.toMatch(/node_modules\/|at Object\.|TypeError:|ReferenceError:/)
  }
})

test('no public or study route overflows horizontally on phone or desktop', async ({
  page,
}) => {
  const routes = [...indexableRoutes(), '/privacy', '/whatdoyouthink']
  for (const route of routes) {
    await page.goto(route)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    )
    expect(
      overflow,
      `${route} overflows viewport horizontally by ${overflow}px`,
    ).toBeLessThanOrEqual(1)
  }
})

test('survey Start control stays disabled until consent is chosen', async ({
  page,
}) => {
  await page.goto('/whatdoyouthink')
  const startBtn = page.getByRole('button', { name: /^start$/i })
  await expect(startBtn).toBeVisible()
  await expect(startBtn).toBeDisabled()
  await expect(page.getByRole('heading', { name: 'The AYO Relationship Study' })).toBeVisible()
  await expect(page.getByTestId('section-indicator')).toHaveCount(0)
})

test('rapid double-clicks on quiz start and options do not skip questions', async ({
  page,
}) => {
  await page.goto('/your-pattern')
  const agree = page.getByRole('button', { name: 'I agree, start' })
  await agree.dblclick()
  await expect(page.getByText(`1 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  const firstOption = page.getByText(QUIZ[0].options[0], { exact: true })
  await firstOption.dblclick()
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()
})

test('repeated branch switching between solo and partnered ends consistently', async ({
  page,
}) => {
  await page.goto('/your-pattern')
  await page.getByRole('button', { name: 'I agree, start' }).click()

  // Solo -> Back -> Partnered -> Back -> Solo -> Finish.
  await page.getByText(SOLO_STATUSES[0], { exact: true }).click()
  await expect(page.getByText(`2 of ${TOTAL_SOLO_QUESTIONS}`)).toBeVisible()

  await page.getByRole('button', { name: 'Back' }).click()
  await page.getByText(QUIZ[0].options[0], { exact: true }).click()
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  await page.getByRole('button', { name: 'Back' }).click()
  await page.getByText(SOLO_STATUSES[1], { exact: true }).click()
  await expect(page.getByText(`2 of ${TOTAL_SOLO_QUESTIONS}`)).toBeVisible()

  for (let i = 1; i < TOTAL_SOLO_QUESTIONS; i++) {
    const q = SOLO_QUESTIONS[i - 1]
    await page.getByText(q.options[0], { exact: true }).click()
  }

  await expect(page.getByText('Where to start')).toBeVisible()
  const result = await page.locator('main').innerText()
  expect(/\byour partner\b/i.test(result)).toBe(false)
})

test('quiz still reaches a result if background save requests fail', async ({
  page,
}) => {
  // Abort server action POSTs to simulate offline/database outage.
  await page.route('**/your-pattern**', async (route) => {
    if (route.request().method() === 'POST') {
      await route.abort('failed')
    } else {
      await route.continue()
    }
  })

  await page.goto('/your-pattern')
  await page.getByRole('button', { name: 'I agree, start' }).click()

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = QUIZ[i]
    await page.getByText(q.options[0], { exact: true }).click()
    if (q.multiple) {
      await page.getByRole('button', { name: /Continue|See where to start/ }).click()
    }
  }

  await expect(page.getByText('Where to start')).toBeVisible()
  const ctaHref = await page
    .getByRole('link', { name: /Create an account/i })
    .getAttribute('href')
  // No claim_token should be promised when the background save failed.
  expect(ctaHref).toBeTruthy()
  expect(ctaHref).not.toContain('claim=')
})
