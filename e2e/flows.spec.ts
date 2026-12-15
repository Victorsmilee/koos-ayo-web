import { expect, test } from '@playwright/test'
import { indexableRoutes } from '../src/lib/nav'
import { PATHS, QUIZ, TOTAL_QUESTIONS } from '../src/lib/quiz'
import { openWhatHelps } from './result-lens'

/**
 * Positive end-to-end journeys across the full marketing site, mobile and
 * desktop navigation, editorial photography, quiz path outcomes, and live
 * SEO / AI search discovery endpoints. Runs without database credentials.
 */

const PUBLIC_ROUTES = indexableRoutes()
const PHOTO_ROUTES = ['/', '/how-it-works', '/about', '/research']

test('every public route responds 200 with zero console or runtime errors', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return
    const text = msg.text()
    // Outside Vercel hosting /_vercel/insights/script.js returns 404, and dev HMR may be disabled.
    if (
      text.includes('_vercel/insights/script.js') ||
      text.includes('status of 404') ||
      text.includes('/_next/hmr')
    ) {
      return
    }
    errors.push(`console.error: ${text}`)
  })

  for (const route of [...PUBLIC_ROUTES, '/privacy', '/whatdoyouthink']) {
    const res = await page.goto(route)
    expect(res?.status(), `${route} did not return 200`).toBe(200)
    await expect(page.locator('main')).toBeVisible()
  }

  expect(errors, 'unexpected browser errors across routes').toEqual([])
})

test('navigation reaches key pages cleanly on both desktop and phone', async ({
  page,
}, testInfo) => {
  await page.goto('/')

  if (testInfo.project.name === 'phone') {
    const menuBtn = page.getByRole('button', { name: /menu/i })
    await expect(menuBtn).toBeVisible()
    await menuBtn.click()
    const dialog = page.locator('dialog[open]')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('link', { name: 'Home' })).toBeVisible()
    await dialog.getByRole('link', { name: 'How it works' }).click()
    await expect(page).toHaveURL(/\/how-it-works$/)

    // Expand More accordion on mobile to reach Safety and support.
    await page.getByRole('button', { name: /menu/i }).click()
    await expect(page.locator('dialog[open]')).toBeVisible()
    await dialog.getByRole('button', { name: 'More' }).click()
    await dialog.getByRole('link', { name: /Safety and support/i }).click()
    await expect(page).toHaveURL(/\/safety$/)

    // Escape closes the mobile menu dialog cleanly.
    await page.getByRole('button', { name: /menu/i }).click()
    await expect(page.locator('dialog[open]')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('dialog[open]')).toHaveCount(0)
  } else {
    const header = page.locator('header')
    await expect(header.getByRole('link', { name: 'Home', exact: true })).toBeVisible()
    await header.getByRole('link', { name: 'How it works' }).click()
    await expect(page).toHaveURL(/\/how-it-works$/)

    // Products dropdown reaches an individual planned experience page.
    await header.getByRole('button', { name: 'Products' }).click()
    await header.getByRole('link', { name: /Reaction Interrupt/i }).click()
    await expect(page).toHaveURL(/\/products\/reaction-interrupt$/)

    // About dropdown reaches About KooS.
    await header.getByRole('button', { name: 'About' }).click()
    await header.getByRole('link', { name: /About KooS/i }).click()
    await expect(page).toHaveURL(/\/about$/)

    // More dropdown reaches Research and Safety and support.
    await header.getByRole('button', { name: 'More' }).click()
    await header.getByRole('link', { name: /Research\b/i }).first().click()
    await expect(page).toHaveURL(/\/research$/)

    await header.getByRole('button', { name: 'More' }).click()
    await expect(header.getByRole('button', { name: 'More' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    await page.keyboard.press('Escape')
    await expect(header.getByRole('button', { name: 'More' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  }
})

test('dropdown links are server-rendered for crawlers, /products pages work, and /safty redirects to /safety', async ({
  request,
  page,
}) => {
  // Raw SSR HTML must include dropdown links without any JavaScript interaction.
  const homeRes = await request.get('/en')
  expect(homeRes.status()).toBe(200)
  const html = await homeRes.text()
  for (const href of [
    '/products',
    '/products/reaction-interrupt',
    '/products/before-you-send',
    '/products/two-truths',
    '/products/challenge-me',
    '/products/speak-with-soul',
    '/products/outcome-feedback',
    '/products/relationship-playbook',
    '/about',
    '/our-story',
    '/research',
    '/pricing',
    '/therapists',
    '/safety',
  ]) {
    expect(html, `SSR HTML missing crawlable dropdown link /en${href}`).toContain(
      `href="/en${href}"`,
    )
  }

  // Permanent 308 redirect from /safty typo to /safety.
  const typoRes = await request.get('/safty', { maxRedirects: 0 })
  expect(typoRes.status()).toBe(308)
  expect(typoRes.headers().location).toMatch(/\/safety$/)

  // Dedicated product page explains the experience and leads to quiz and sign-up.
  await page.goto('/products/before-you-send')
  await expect(page.locator('main h1')).toHaveText('Before You Send')
  await expect(
    page.locator('main').getByRole('link', { name: /Discover your pattern/i }),
  ).toBeVisible()
  await expect(
    page.locator('main').getByRole('link', { name: /Sign up or log in/i }),
  ).toHaveAttribute('href', /app\.koos-ayo\.com\/signin/)
})

test('every editorial photograph loads cleanly with natural dimensions', async ({
  page,
}) => {
  const seenSources = new Set<string>()

  for (const route of PHOTO_ROUTES) {
    await page.goto(route, { waitUntil: 'networkidle' })
    const imgs = page.locator('main img')
    const count = await imgs.count()
    expect(count, `${route} rendered no editorial photographs`).toBeGreaterThan(0)

    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i)
      await img.scrollIntoViewIfNeeded()
      await expect
        .poll(
          () =>
            img.evaluate(
              (el) =>
                (el as HTMLImageElement).complete &&
                (el as HTMLImageElement).naturalWidth > 0,
            ),
          { timeout: 10_000 },
        )
        .toBe(true)

      const src = await img.getAttribute('src')
      const alt = await img.getAttribute('alt')
      expect(src).toBeTruthy()
      expect((alt ?? '').trim().length).toBeGreaterThanOrEqual(12)
      if (src) seenSources.add(src)
    }
  }

  // All 10 editorial photos (7 from main + 3 new Nano Banana moments) should appear across the site.
  expect(seenSources.size).toBeGreaterThanOrEqual(10)
})

test('quiz branching reaches Before You Send for message-focused answers', async ({
  page,
}) => {
  await page.goto('/your-pattern')
  await page.getByRole('button', { name: 'I agree, start' }).click()

  const whenIndex = QUIZ.findIndex((q) => q.id === 'when')
  const messageOption = QUIZ[whenIndex].options.findIndex((o) =>
    o.includes('Before I send a message'),
  )
  expect(messageOption).toBeGreaterThan(-1)

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const q = QUIZ[i]
    const choice = i === whenIndex ? messageOption : 0
    await page.getByText(q.options[choice], { exact: true }).click()
    if (q.multiple) {
      await page.getByRole('button', { name: /Continue|See where to start/ }).click()
    }
  }

  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()
  await expect(page.getByText(PATHS.beforeYouSend.name, { exact: true })).toBeVisible()
})

test('SEO, AI search discovery, manifest, and dynamic social cards serve live', async ({
  request,
  page,
}) => {
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  const robotsText = await robots.text()
  expect(robotsText).toContain('OAI-SearchBot')
  expect(robotsText).toContain('PerplexityBot')
  expect(robotsText).toContain('Disallow: /whatdoyouthink')
  expect(robotsText).toContain('Disallow: /privacy')
  expect(robotsText).toContain('Sitemap:')

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  const sitemapXml = await sitemap.text()
  for (const route of PUBLIC_ROUTES) {
    const suffix = route === '/' ? '/' : route
    expect(sitemapXml).toContain(suffix)
  }
  expect(sitemapXml).toContain('<image:loc>')
  expect(sitemapXml).not.toContain('/whatdoyouthink')
  expect(sitemapXml).not.toContain('/privacy')

  const manifest = await request.get('/manifest.webmanifest')
  expect(manifest.status()).toBe(200)
  const manifestJson = await manifest.json()
  expect(manifestJson.short_name).toBe('KooS')

  for (const path of ['/llms.txt', '/llms-full.txt']) {
    const res = await request.get(path)
    expect(res.status(), `${path} did not return 200`).toBe(200)
    const text = await res.text()
    expect(text).toContain('KooS')
    expect(text).not.toContain('/whatdoyouthink')
  }

  for (const card of ['/opengraph-image', '/twitter-image']) {
    const res = await request.get(card)
    expect(res.status(), `${card} did not return 200`).toBe(200)
    expect(res.headers()['content-type']).toContain('image/png')
  }

  // Every public route carries a canonical link and parseable JSON-LD scripts.
  for (const route of PUBLIC_ROUTES) {
    await page.goto(route)
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    expect(canonical, `${route} missing canonical`).toBeTruthy()

    const scripts = page.locator('script[type="application/ld+json"]')
    const scriptCount = await scripts.count()
    expect(scriptCount, `${route} missing JSON-LD`).toBeGreaterThanOrEqual(2)
    for (let i = 0; i < scriptCount; i++) {
      const raw = await scripts.nth(i).textContent()
      expect(() => JSON.parse(raw ?? '')).not.toThrow()
    }
  }
})
