import { expect, test } from '@playwright/test'

/**
 * Log in and Create an account can be reached from every page but the survey,
 * the prepared therapist email is never called sent, and leaving the pattern
 * check part-way is counted as a number. 30 Dec 2026.
 */
const LOGIN = /^https:\/\/app\.koos-ayo\.com\/signin\?mode=login/
const CREATE = /^https:\/\/app\.koos-ayo\.com\/signin\?mode=create/

for (const path of ['/', '/pricing', '/how-it-works', '/et/products', '/pt/about', '/yo/safety']) {
  test(`both doors are on ${path}`, async ({ page, isMobile }) => {
    await page.goto(path)
    const phone = isMobile || (page.viewportSize()?.width ?? 0) < 1024
    if (phone) await page.locator('header button[aria-haspopup="dialog"]').click()
    const links = page.getByTestId('account-links-header').locator('visible=true').locator('a')
    await expect(links).toHaveCount(2)
    await expect(links.nth(0)).toHaveAttribute('href', LOGIN)
    await expect(links.nth(1)).toHaveAttribute('href', CREATE)
    for (const link of await links.all()) {
      const box = (await link.boundingBox())!
      expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width)
      if (phone) expect(box.height).toBeGreaterThanOrEqual(52)
    }
    const footer = page.getByTestId('account-links-footer').locator('a')
    await expect(footer.nth(0)).toHaveAttribute('href', LOGIN)
    await expect(footer.nth(1)).toHaveAttribute('href', CREATE)
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
    expect(over).toBeLessThanOrEqual(1)
  })
}

test('the survey offers no account', async ({ page }) => {
  await page.goto('/whatdoyouthink')
  await expect(page.locator('header').first()).toBeVisible()
  await expect(page.locator('a[href*="app.koos-ayo.com/signin"]')).toHaveCount(0)
})

test('the pattern check leaves the account links to its own result, which carries the pattern', async ({ page }) => {
  for (const path of ['/your-pattern', '/et/your-pattern']) {
    await page.goto(path)
    await expect(page.locator('footer')).toBeAttached()
    await expect(page.getByTestId('account-links-footer')).toHaveCount(0)
  }
})

test('a prepared therapist email is not called sent', async ({ page }) => {
  await page.goto('/therapists')
  const form = page.locator('form').first()
  await form.getByRole('textbox').first().fill('Tallinn')
  await form.locator('button[type="submit"]').click()
  await expect(page.getByText('Not sent yet. Open the email and press send.')).toBeVisible()
  await expect(page.getByText(/Interest noted/)).toHaveCount(0)
})

test('leaving the pattern check part-way counts a question number and nothing else', async ({ page }) => {
  // Keeps the queue readable: the real script would drain it.
  await page.route('**/_vercel/insights/**', (route) => route.abort())
  await page.goto('/your-pattern')
  await page.getByRole('button', { name: /Start/i }).first().click()
  await expect(page.locator('input[type="radio"], input[type="checkbox"]').first()).toBeAttached()
  // What a closed tab or a link away fires. Twice, because it must count once.
  await page.evaluate(() => {
    window.dispatchEvent(new Event('pagehide'))
    window.dispatchEvent(new Event('pagehide'))
  })
  const queued = await page.evaluate(() => JSON.stringify((window as unknown as { vaq?: unknown }).vaq ?? []))
  expect(queued.split('quiz_abandoned').length - 1).toBe(1)
  expect(queued).toContain('"name":"quiz_abandoned","data":{"stoppedAt":1}')
})

test('no menu is hidden behind the controls beside it at 1024px, in any language', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 700 })
  for (const lang of ['', '/es', '/pt', '/et', '/it', '/yo']) {
    await page.goto(`${lang}/pricing`)
    const last = page.locator('header nav[aria-label="Main"] > ul > li').last().locator(':scope > button, :scope > a')
    // A trial click fails if anything else would receive it.
    await last.click({ trial: true, timeout: 5000 })
    const covered = await last.evaluate((el) => {
      const b = el.getBoundingClientRect()
      const hit = document.elementFromPoint(b.right - 2, b.top + b.height / 2)
      return !el.contains(hit) && hit !== el
    })
    expect(covered, `${lang || '/en'} menu is covered`).toBe(false)
  }
})
