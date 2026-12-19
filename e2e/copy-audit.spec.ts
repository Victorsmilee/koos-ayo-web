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

test('no two photographs stack on top of each other with nothing between them', async ({
  page,
}, testInfo) => {
  // On 19 Dec 2026 the home page put two photographs in `grid gap-6
  // sm:grid-cols-2`. Two columns start at 640px, so on every phone the pair
  // collapsed into one column and the two images sat one directly above the
  // other, 24px apart, with not a word of copy between them.
  //
  // Adjacency in the markup is not the fault: side by side is a fine way to
  // show a pair, and that is what the same markup does on a wide screen. The
  // fault is adjacency rendered as a VERTICAL pile, so this measures boxes
  // rather than reading the DOM order alone: the pair fails only when the
  // second image starts below the bottom of the first and the two share
  // horizontal space, which is what "stacked" means to someone scrolling.
  //
  // It runs in the phone project as well as the desktop one, which is the
  // point: the desktop layout was always fine and only the phone was wrong.
  for (const route of ALL_ROUTES) {
    await page.goto(route)
    // Photographs below the fold are lazy, so walk the page before looking.
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.6)
      for (let y = 0; y <= document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 120))
      }
    })

    const stacked = await page.evaluate(() => {
      const main = document.querySelector('main') ?? document.body
      const shown = (el: Element) => {
        const s = getComputedStyle(el)
        if (s.display === 'none' || s.visibility === 'hidden') return false
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.height > 0
      }
      type Item =
        | { kind: 'img'; alt: string; top: number; bottom: number; left: number; right: number }
        | { kind: 'text' }
      const order: Item[] = []
      const walk = document.createTreeWalker(
        main,
        NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
      )
      let node: Node | null
      while ((node = walk.nextNode())) {
        if (node.nodeType === Node.TEXT_NODE) {
          const parent = node.parentElement
          if (node.textContent?.trim() && parent && shown(parent)) {
            order.push({ kind: 'text' })
          }
        } else if ((node as Element).tagName === 'IMG' && shown(node as Element)) {
          const el = node as Element
          const r = el.getBoundingClientRect()
          order.push({
            kind: 'img',
            alt: el.getAttribute('alt') ?? '',
            top: r.top + window.scrollY,
            bottom: r.bottom + window.scrollY,
            left: r.left,
            right: r.right,
          })
        }
      }
      const piles: string[] = []
      for (let i = 0; i < order.length - 1; i++) {
        const here = order[i]
        const next = order[i + 1]
        if (here.kind !== 'img' || next.kind !== 'img') continue
        const below = next.top >= here.bottom
        const sharesColumn = next.left < here.right && next.right > here.left
        if (below && sharesColumn) {
          piles.push(`"${here.alt}" directly above "${next.alt}"`)
        }
      }
      return piles
    })

    expect(
      stacked,
      `${route} on ${testInfo.project.name}: photographs piled vertically with no copy between them`,
    ).toEqual([])
  }
})
