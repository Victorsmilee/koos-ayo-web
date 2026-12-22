import { expect, test } from '@playwright/test'
import { indexableRoutes } from '../src/lib/nav'
import {
  QUIZ,
  questionsFor,
  SOLO_STATUSES,
  TOTAL_QUESTIONS,
} from '../src/lib/quiz'
import { getQuizDictionary } from '../src/lib/locales/quiz'
import { openWhatHelps } from './result-lens'

/**
 * The result CTA in English, read from the dictionary rather than typed here.
 * The label changed on 13 Dec 2026 from "Create an account" to the copy below,
 * and a literal in this file would have gone stale silently.
 */
const SAVE_CTA = getQuizDictionary('en').ui.savePatternCta

/**
 * Answer the question on screen. A multi-select question does not advance on a
 * tap: the answer is not complete until the person says it is, so it needs the
 * Continue button. Choose-up-to-two arrived on 12 Dec 2026 and this loop had
 * been written when every question advanced on a single tap.
 */
async function pick(
  page: import('@playwright/test').Page,
  question: { options: readonly string[]; multiple?: boolean },
  choice = 0,
) {
  await page.getByText(question.options[choice], { exact: true }).click()
  if (question.multiple) {
    await page.getByRole('button', { name: /Continue|See where to start/ }).click()
  }
}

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
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  await page.getByRole('button', { name: 'Back' }).click()
  await page.getByText(QUIZ[0].options[0], { exact: true }).click()
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  await page.getByRole('button', { name: 'Back' }).click()
  await page.getByText(SOLO_STATUSES[1], { exact: true }).click()
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  /* The solo path is the same seventeen questions, three of them reworded, so
   * it is walked from the same list rather than a second one. */
  const soloPath = questionsFor({ [QUIZ[0].id]: [SOLO_STATUSES[1]] })
  for (let i = 1; i < TOTAL_QUESTIONS; i++) {
    await pick(page, soloPath[i])
  }

  await openWhatHelps(page)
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
    await pick(page, QUIZ[i])
  }

  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()
  const ctaHref = await page
    .getByRole('link', { name: SAVE_CTA })
    .getAttribute('href')
  // No claim_token should be promised when the background save failed.
  expect(ctaHref).toBeTruthy()
  expect(ctaHref).not.toContain('claim=')
})
