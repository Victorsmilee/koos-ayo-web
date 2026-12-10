import { expect, test } from '@playwright/test'
import { indexableRoutes } from '../src/lib/nav'

/**
 * Automated copy, typo, brand spelling, voice-guide, and sentence-assumption
 * audit across every rendered route. Encodes docs/brand/foundations/voice.md
 * and docs/brand/foundations/naming.md directly into browser checks.
 */

const MARKETING_ROUTES = indexableRoutes()
const ALL_ROUTES = [...MARKETING_ROUTES, '/privacy', '/whatdoyouthink']

const BANNED_VOICE_TERMS = [
  /\btoxic\b/i,
  /\bnarcissist\b/i,
  /\bgaslighting\b/i,
  /\bdisorder\b/i,
  /\bfix your relationship\b/i,
  /\bsave your marriage\b/i,
]

const PLACEHOLDER_LEFTOVERS = [
  /\blorem ipsum\b/i,
  /\bTEAM TO CONFIRM\b/,
  /\bTODO\b/,
  /\bFIXME\b/,
  /\bTBD\b/,
]

const DOUBLED_WORD = /\b(the|and|to|of|in|for|is|it|a|an|that|with|you|your)[ \t]+\1\b/i

test('brand naming stays strictly KooS in running copy and never slips to Koos or bare KOOS', async ({
  page,
}) => {
  for (const route of ALL_ROUTES) {
    await page.goto(route)
    // Read authored text nodes (ignoring CSS text-transform: uppercase on eyebrows
    // and ignoring script/style/svg tags) so genuine copy casing slips are caught.
    const text = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      const parts: string[] = []
      let node = walker.nextNode()
      while (node) {
        const tag = node.parentElement?.tagName.toLowerCase() ?? ''
        if (!['script', 'style', 'svg', 'text', 'tspan'].includes(tag)) {
          const v = node.nodeValue?.trim()
          if (v) parts.push(v)
        }
        node = walker.nextNode()
      }
      return parts.join(' ')
    })
    const title = await page.title()
    const desc =
      (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
    const combined = `${title}\n${desc}\n${text}`

    // "Koos Ayo" is the sole allowed copyright spelling; plain "Koos" elsewhere is a bug.
    const withoutCopyright = combined.replace(/\bKoos Ayo\b/g, '')
    expect(
      /\bKoos\b/.test(withoutCopyright),
      `wrong brand spelling "Koos" found on ${route}`,
    ).toBe(false)

    // Bare "KOOS" without "-AYO" is banned in authored text.
    const withoutWordmark = combined.replace(/\bKOOS-AYO\b/g, '')
    expect(
      /\bKOOS\b/.test(withoutWordmark),
      `bare uppercase "KOOS" found on ${route}`,
    ).toBe(false)
  }
})

test('no typos, doubled words, placeholders, or em/en dashes appear on any route', async ({
  page,
}) => {
  for (const route of ALL_ROUTES) {
    await page.goto(route)
    const mainText = await page.locator('main').innerText()

    expect(
      DOUBLED_WORD.exec(mainText)?.[0] ?? null,
      `doubled word found on ${route}`,
    ).toBeNull()

    for (const pattern of PLACEHOLDER_LEFTOVERS) {
      expect(
        pattern.test(mainText),
        `placeholder ${pattern} found on ${route}`,
      ).toBe(false)
    }

    // Zero em dashes (\u2014) or non-numeric en dashes (\u2013).
    expect(mainText.includes('\u2014'), `em dash found on ${route}`).toBe(false)
    const nonNumericEnDash = /(?<!\d)\u2013|\u2013(?!\d)/.test(mainText)
    expect(nonNumericEnDash, `en dash found on ${route}`).toBe(false)
  }
})

test('marketing copy obeys voice rules: no clinical labels, marital assumptions, or exclamation marks', async ({
  page,
}) => {
  for (const route of MARKETING_ROUTES) {
    await page.goto(route)
    const mainText = await page.locator('main').innerText()

    for (const banned of BANNED_VOICE_TERMS) {
      expect(
        banned.test(mainText),
        `banned voice phrase ${banned} found on ${route}`,
      ).toBe(false)
    }

    // Voice rule: use "partner", never assume marriage with "spouse".
    expect(
      /\bspouse\b/i.test(mainText),
      `marital assumption "spouse" found on ${route}`,
    ).toBe(false)

    // Voice rule: marketing tone is plain, specific, slightly dry, no exclamation marks.
    expect(
      mainText.includes('!'),
      `exclamation mark found in marketing copy on ${route}`,
    ).toBe(false)
  }
})

test('every route has exactly one H1 and keeps photography off the quiz and survey', async ({
  page,
}) => {
  for (const route of ALL_ROUTES) {
    await page.goto(route)
    const h1Count = await page.locator('main h1').count()
    expect(h1Count, `${route} should have exactly one main h1`).toBe(1)

    const title = (await page.title()).trim()
    expect(title.length, `${route} has empty title`).toBeGreaterThan(3)
  }

  // Brand guide rule: no photographs on the quiz or research survey routes.
  for (const quietRoute of ['/your-pattern', '/whatdoyouthink']) {
    await page.goto(quietRoute)
    await expect(page.locator('main img')).toHaveCount(0)
  }
})
