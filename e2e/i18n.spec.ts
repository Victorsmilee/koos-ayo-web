import { expect, test } from '@playwright/test'
import { TOTAL_QUESTIONS } from '../src/lib/quiz'
import { openWhatHelps } from './result-lens'

const LOCALE_CHECKS = [
  { code: 'en', lang: 'en-GB', sample: /real relationships|Discover your pattern/i },
  { code: 'es', lang: 'es', sample: /Descubre tu patrón|relaciones/i },
  { code: 'pt', lang: 'pt', sample: /Descobre o teu padrão|Descubra|relacionamentos/i },
  { code: 'et', lang: 'et', sample: /Avasta oma muster|suht/i },
  { code: 'it', lang: 'it', sample: /Scopri il tuo schema|relazioni/i },
  { code: 'yo', lang: 'yo', sample: /Ṣàwárí|ìbáṣepọ̀/i },
] as const

test.describe('Multilingual marketing site (6 languages)', () => {
  test('unprefixed routes redirect to /en, /safty redirects 308, and /whatdoyouthink stays unprefixed', async ({
    request,
  }) => {
    const home = await request.get('/', { maxRedirects: 0 })
    expect(home.status()).toBe(307)
    expect(home.headers()['location']).toMatch(/\/en$/)

    const typo = await request.get('/safty', { maxRedirects: 0 })
    expect(typo.status()).toBe(308)
    expect(typo.headers()['location']).toMatch(/\/(en\/)?safety$/)

    const esTypo = await request.get('/es/safty', { maxRedirects: 0 })
    expect(esTypo.status()).toBe(308)
    expect(esTypo.headers()['location']).toMatch(/\/es\/safety$/)

    const survey = await request.get('/whatdoyouthink', { maxRedirects: 0 })
    expect(survey.status()).toBe(200)
    expect(survey.headers()['x-robots-tag']).toContain('noindex')

    const esPrivacy = await request.get('/es/privacy', { maxRedirects: 0 })
    expect(esPrivacy.status()).toBe(200)
    expect(esPrivacy.headers()['x-robots-tag']).toContain('noindex')
  })

  test('every language renders with matching html lang, symmetric hreflang, and native copy', async ({
    page,
  }) => {
    for (const { code, lang, sample } of LOCALE_CHECKS) {
      await page.goto(`/${code}`, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('main')).toContainText(sample)

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href')
      expect(canonical).toBe(`https://koos-ayo.com/${code}`)

      const xDefault = await page
        .locator('link[rel="alternate"][hreflang="x-default"]')
        .getAttribute('href')
      expect(xDefault).toBe('https://koos-ayo.com/en')

      const yoHref = await page
        .locator('link[rel="alternate"][hreflang="yo"]')
        .getAttribute('href')
      expect(yoHref).toBe('https://koos-ayo.com/yo')
    }
  })

  test('browser language suggestion banner offers Spanish without forcing redirect', async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      locale: 'es-ES',
      viewport: { width: 1280, height: 800 },
    })
    const page = await context.newPage()
    try {
      await page.goto(`${baseURL}/en`, { waitUntil: 'domcontentloaded' })
      // Must NOT automatically redirect to /es.
      await expect(page).toHaveURL(/\/en$/)
      const banner = page.getByTestId('language-suggestion-banner')
      await expect(banner).toBeVisible()
      await expect(banner).toHaveAttribute('lang', 'es')

      // Accepting switches cleanly to /es.
      await banner.locator('button').first().click()
      await expect(page).toHaveURL(/\/es$/)
      await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    } finally {
      await context.close()
    }
  })

  test('mid-quiz language switching (en -> yo -> es) preserves step and previous answers', async ({
    page,
  }) => {
    await page.goto('/en/your-pattern', { waitUntil: 'domcontentloaded' })

    // Consent screen -> start quiz
    await page.getByRole('button', { name: /Start|Begin/i }).click()
    // Q1: In a committed relationship
    await page.locator('label', { hasText: 'In a committed relationship' }).click()
    // Q2: wait for the second screen, then answer it
    await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()
    await page.locator('label', { hasText: 'Good, with some hard patches' }).click()
    await expect(page.getByText(`3 of ${TOTAL_QUESTIONS}`)).toBeVisible()

    // Switch mid-quiz to Yoruba
    await page.getByTestId('quiz-language-selector').click()
    await page.locator('a[hreflang="yo"]').first().click()
    await expect(page).toHaveURL(/\/yo\/your-pattern/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'yo')
    await expect(page.getByText(new RegExp(`3 nínú ${TOTAL_QUESTIONS}`))).toBeVisible()

    // Switch mid-quiz to Spanish
    await page.getByTestId('quiz-language-selector').click()
    await page.locator('a[hreflang="es"]').first().click()
    await expect(page).toHaveURL(/\/es\/your-pattern/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'es')
    await expect(page.getByText(new RegExp(`3 de ${TOTAL_QUESTIONS}`))).toBeVisible()

    // Go back one step and confirm Q2 answer is still checked
    await page.getByRole('button', { name: /Atrás|Volver/i }).click()
    await expect(page.getByText(new RegExp(`2 de ${TOTAL_QUESTIONS}`))).toBeVisible()
    const checked = page.locator('main input:checked')
    await expect(checked).toHaveCount(1)
  })

  test('Spanish quiz results show Tier 1 disclosure and pass ?lang=es to app.koos-ayo.com', async ({
    page,
  }) => {
    await page.goto('/es/your-pattern', { waitUntil: 'domcontentloaded' })
    await page.getByRole('button', { name: /Empezar|Comenzar/i }).click()

    /* Walk the whole quiz. It used to stop at fourteen attempts for a path of
     * eight; Stage 2 made every path the same seventeen, so the bound comes
     * from the instrument with a little room for the result screens. */
    const optionRows = page.locator('main label:has(input[type="radio"], input[type="checkbox"])')
    for (let step = 0; step < TOTAL_QUESTIONS + 4; step++) {
      // The result is reached when its first lens is on screen. The Tier 1
      // disclosure used to be the signal, but it sits in the second lens now
      // and is hidden until that tab is opened.
      const done = await page.locator('#result-pane-pattern').isVisible().catch(() => false)
      if (done) break

      await optionRows.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {})
      const count = await optionRows.count()
      if (count === 0) break
      const targetIdx = step === 0 ? Math.min(3, count - 1) : 0

      /*
       * Wait for the question that is on screen to settle before clicking it.
       *
       * Single-select advances on a tap after a deliberate 320ms delay (see
       * quiz-client.tsx), so a click fired while the previous question is
       * still transitioning hits a label that is about to be replaced.
       * Playwright reported exactly that on CI: "element is not stable",
       * then "element was detached from the DOM". The old fixed 450ms wait
       * was a guess that held locally and lost the race on a slower runner.
       *
       * Keying on the label's own id means the loop waits for the real thing
       * it depends on rather than for a number somebody tuned.
       */
      const labelId = await optionRows.nth(targetIdx).getAttribute('for')
      await optionRows.nth(targetIdx).click()

      // If multi-select question, click Continue button
      const continueBtn = page.getByRole('button', { name: /Continuar|Siguiente|Ver/i })
      if (await continueBtn.isVisible().catch(() => false)) {
        await continueBtn.click()
      }

      // The screen has moved on once that label is gone, or the run is over.
      if (labelId) {
        await page
          .locator(`main label[for="${labelId}"]`)
          .waitFor({ state: 'detached', timeout: 5000 })
          .catch(() => {})
      }
    }

    await openWhatHelps(page)
    // Two now, one above each door into the app (audit F-31, 30 Dec 2026):
    // the top CTA pair and the bottom one. Either is enough for this check.
    await expect(page.getByTestId('tier1-language-disclosure').first()).toBeVisible()
    const appLink = page.locator('a[href^="https://app.koos-ayo.com/signin"]').first()
    await expect(appLink).toBeVisible()
    const href = await appLink.getAttribute('href')
    expect(href).toContain('lang=es')
  })

  test('country-agnostic safety selector works independently of language', async ({
    page,
  }) => {
    await page.goto('/yo/safety', { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('lang', 'yo')

    const select = page.locator('#safety-country-select')
    await expect(select).toBeVisible()
    await expect(select).toHaveValue('global')

    await select.selectOption('ee')
    await expect(page.locator('main')).toContainText('116 006')

    await select.selectOption('ng')
    await expect(page.locator('main')).toContainText('112')
  })

  test('pseudo-localisation layout stress test causes zero horizontal overflow', async ({
    page,
  }) => {
    for (const url of ['/en?pseudo=1', '/en/products?pseudo=1', '/en/your-pattern?pseudo=1']) {
      await page.goto(url, { waitUntil: 'domcontentloaded' })
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(
        overflow.scrollWidth,
        `horizontal overflow on ${url}: ${overflow.scrollWidth} > ${overflow.clientWidth}`,
      ).toBeLessThanOrEqual(overflow.clientWidth + 1)
    }
  })
})
