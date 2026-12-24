import { expect, test } from '@playwright/test'

/**
 * 23 Dec 2026 audit. The survey block holds a defect reproduced in production
 * (analytics and the experiment cookie on /en/whatdoyouthink, and the cookie
 * set by background prefetches). The 320px block is a guard: a reported header
 * overflow did not reproduce in English at 320px, and this keeps it that way.
 */

test.describe('the survey carries no analytics and no experiment cookie, at any URL', () => {
  for (const path of ['/en/whatdoyouthink', '/es/whatdoyouthink', '/yo/whatdoyouthink']) {
    test(`${path} lands on the bare survey with nothing attached`, async ({ page, context }) => {
      const insights: string[] = []
      page.on('request', (r) => {
        if (r.url().includes('/_vercel/insights')) insights.push(r.url())
      })
      await page.goto(path)
      await expect(page).toHaveURL(/\/whatdoyouthink$/)
      await page.waitForTimeout(1500)
      expect(insights).toEqual([])
      expect((await context.cookies()).map((c) => c.name)).not.toContain('koos-exp')
    })
  }

  test('a respondent who never leaves the survey is not given the experiment cookie', async ({ page, context }) => {
    // The header's links prefetch marketing routes in the background.
    await page.goto('/whatdoyouthink')
    await page.mouse.move(10, 10)
    await page.waitForTimeout(2500)
    expect((await context.cookies()).map((c) => c.name)).not.toContain('koos-exp')
  })

})

test.describe('the split test stores nothing on the device, 24 Dec 2026', () => {
  test('a home page visit sets no experiment cookie, and the quiz link carries the letter', async ({ page, context }) => {
    await page.goto('/en')
    expect((await context.cookies()).map((c) => c.name)).not.toContain('koos-exp')
    const hrefs = await page.locator('main a[href*="/your-pattern?v="]').evaluateAll((as) =>
      as.map((a) => a.getAttribute('href')),
    )
    expect(hrefs.length).toBeGreaterThan(0)
    for (const h of hrefs) expect(h).toMatch(/\/your-pattern\?v=[ab]$/)
  })

  test('both headlines are actually served', async ({ page }) => {
    // Rendered per request. A prerendered home page would freeze one draw
    // for every visitor, and the test would silently compare nothing.
    const seen = new Set<string>()
    for (let i = 0; i < 24 && seen.size < 2; i++) {
      await page.goto('/en')
      const href = await page.locator('main a[href*="/your-pattern?v="]').first().getAttribute('href')
      seen.add(href ?? '')
    }
    expect([...seen].sort()).toEqual(['/en/your-pattern?v=a', '/en/your-pattern?v=b'])
  })

  test('a browser holding the old cookie has it removed', async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: 'koos-exp', value: 'hero-headline:b', url: baseURL ?? 'http://localhost:3000' }])
    await page.goto('/en')
    expect((await context.cookies()).map((c) => c.name)).not.toContain('koos-exp')
  })
})

test('at 320px the header fits and the menu button is on screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  for (const path of ['/en', '/en/pricing', '/en/your-pattern', '/en/privacy']) {
    await page.goto(path)
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    expect(scrollWidth, `${path} scrolls sideways`).toBeLessThanOrEqual(innerWidth)
    // The quiz has its own minimal header with no menu, by design.
    if (path === '/en/your-pattern') continue
    const menu = page.getByRole('button', { name: 'Open menu' })
    await expect(menu).toBeVisible()
    const box = await menu.boundingBox()
    expect(box, `${path}: no menu button`).not.toBeNull()
    expect(box!.x + box!.width, `${path}: menu button off-screen`).toBeLessThanOrEqual(320)
  }
})

test('at 320px the language picker is still reachable, from the menu', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/en')
  await page.getByRole('button', { name: 'Open menu' }).click()
  const sheet = page.getByRole('dialog')
  await expect(sheet).toBeVisible()
  // The bar hides its picker below sm; the sheet must still offer every language.
  await sheet.getByRole('button', { name: /Language/ }).click()
  await expect(sheet.getByRole('link', { name: /Español/ })).toBeVisible()
})
