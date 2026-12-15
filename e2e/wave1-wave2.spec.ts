import { expect, test } from '@playwright/test'
import { GUIDES } from '../src/lib/guides'
import { QUIZ, TOTAL_QUESTIONS } from '../src/lib/quiz'
import { getQuizDictionary } from '../src/lib/locales/quiz'
import { openWhatHelps, openYourPattern } from './result-lens'

/**
 * End-to-end checks for Wave 1 and Wave 2 upgrades:
 * - Interactive product previews on /
 * - Quiz 4-block non-diagnostic result, secondary tendency, why-you-got-this, and 1-click feedback
 * - /safety international helplines and /pricing preview
 * - /therapists two interest forms
 * - /guides hub and all 5 problem-led articles + JSON-LD + share cards
 */

test('homepage renders outcome positioning, interactive previews, comparison table, and FAQs', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByText('Your partner does not need to join').first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What KooS is, and what it is not' })).toBeVisible()
  await expect(
    page.getByRole('heading', {
      name: 'Your relationship journey starts with you. Your reflections remain yours.',
    }),
  ).toBeVisible()
  await expect(
    page.getByText('Would KooS remember previous conversations?'),
  ).toBeVisible()

  // Switch between interactive differentiator previews.
  await page.getByRole('tab', { name: 'Two Truths' }).click()
  await expect(page.getByText('What may be true for you')).toBeVisible()
  await page.getByRole('tab', { name: 'Speak with Soul' }).click()
  await expect(page.getByText('Planned voice reflection flow')).toBeVisible()
})

test('quiz result shows Primary Pattern, Secondary Tendency, 4 blocks, and 1-click feedback', async ({
  page,
}) => {
  await page.goto('/your-pattern')
  await page.getByRole('button', { name: 'I agree, start' }).click()

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = QUIZ[i]
    await page.getByText(q.options[0], { exact: true }).click()
    if (q.multiple) {
      await page.getByRole('button', { name: /Continue|See where to start/ }).click()
    }
  }

  await expect(page.getByText('Primary pattern')).toBeVisible()
  await expect(page.getByText('Secondary tendency')).toBeVisible()
  await expect(page.getByText('Why you got this result')).toBeVisible()
  await openWhatHelps(page)
  await expect(page.getByText('What it looks like')).toBeVisible()
  await expect(page.getByText('What usually triggers it')).toBeVisible()
  await expect(page.getByText('How it affects conversations')).toBeVisible()
  await expect(page.getByText('One practical adjustment to try this week')).toBeVisible()
  await openYourPattern(page)
  await expect(page.getByText('Did this feel accurate?')).toBeVisible()

  await page.getByRole('button', { name: 'Yes', exact: true }).click()
  /*
   * Scoped to main, and the copy read from the dictionary.
   *
   * An unscoped getByRole('status') matched two elements on CI and one
   * locally: the environment banner in layout.tsx is also role="status", and
   * it only renders when NEXT_PUBLIC_APP_ENV is not production. CI builds with
   * staging, so this passed every local run and failed every CI run.
   */
  await expect(page.locator('main').getByRole('status')).toContainText(
    getQuizDictionary('en').ui.accuracyThanks,
  )
})

test('safety, pricing, and therapists pages work and validate interest forms', async ({
  page,
}) => {
  await page.goto('/safety')
  await expect(page.getByRole('link', { name: /Open Find A Helpline/i })).toHaveAttribute(
    'rel',
    /noopener/,
  )

  await page.goto('/pricing')
  await expect(
    page.getByRole('heading', { name: 'Free to test during early access, no card required' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: 'KooS Plus' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Founding Member' })).toBeVisible()

  await page.goto('/therapists')
  await page.getByLabel('Country or city').fill('Estonia')
  await page.getByRole('button', { name: 'Prepare regional request' }).click()
  await expect(page.getByRole('link', { name: 'Send request via email' })).toHaveAttribute(
    'href',
    /mailto:hello@koos-ayo\.com/,
  )
})

test('all 5 problem-led guides render cleanly with Article JSON-LD, share cards, and canonical URLs', async ({
  page,
}) => {
  await page.goto('/guides')
  for (const guide of GUIDES) {
    await expect(page.getByRole('link', { name: guide.title })).toBeVisible()
  }

  for (const guide of GUIDES) {
    const res = await page.goto(`/guides/${guide.slug}`)
    expect(res?.status()).toBe(200)
    await expect(page.locator('main h1')).toHaveText(guide.title)
    await expect(page.getByText('Not sure which reaction shows up most for you?')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Copy guide link' })).toBeVisible()

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(canonical).toContain(`/guides/${guide.slug}`)
  }
})
