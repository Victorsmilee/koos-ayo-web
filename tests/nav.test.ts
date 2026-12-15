import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  FOOTER_NAV,
  HEADER_NAV,
  PRIMARY_NAV,
  SAFETY_HREF,
  headerLinks,
  live,
} from '../src/lib/nav'
import { PRODUCTS, getProduct, getRelatedProducts } from '../src/lib/products'

/**
 * A link in the menu is a promise that the page answers. Nothing in a Next
 * build checks it: a string in an array compiles whether or not a route
 * exists, so a renamed folder leaves a 404 in the header and every test still
 * passes. This is the check that was missing.
 */
function hasRoute(href: string): boolean {
  if (href === '/') return existsSync('src/app/page.tsx')
  if (href.startsWith('/products/')) {
    const slug = href.slice('/products/'.length)
    return (
      existsSync('src/app/products/[slug]/page.tsx') && Boolean(getProduct(slug))
    )
  }
  return existsSync(`src/app${href}/page.tsx`)
}

for (const [name, items] of [
  ['the primary list', PRIMARY_NAV],
  ['the header and dropdowns', headerLinks()],
  ['the footer', FOOTER_NAV],
] as const) {
  test(`every live link in ${name} has a page behind it`, () => {
    for (const item of live(items)) {
      assert.ok(hasRoute(item.href), `${item.href} is in ${name} but has no route`)
    }
  })

  test(`nothing in ${name} is marked planned once its page exists`, () => {
    // The opposite mistake, and the quieter one: the page ships and the menu
    // item stays hidden, so the work is live and unreachable.
    for (const item of items) {
      if (item.status !== 'planned') continue
      assert.ok(
        !hasRoute(item.href),
        `${item.href} exists but is still marked planned in lib/nav.ts`,
      )
    }
  })
}

test('header navigation keeps Home, Products, How it works, Guides, About, and More with Safety included', () => {
  const topLabels = HEADER_NAV.map((entry) =>
    entry.kind === 'link' ? entry.item.label : entry.label,
  )
  assert.deepEqual(topLabels, [
    'Home',
    'Products',
    'How it works',
    'Guides',
    'About',
    'More',
  ])

  const allHeaderHrefs = headerLinks().map((item) => item.href)
  assert.ok(allHeaderHrefs.includes(SAFETY_HREF), 'Safety and support must appear in header navigation')
  assert.ok(allHeaderHrefs.includes('/products'), 'Products overview must appear in header navigation')
  for (const product of PRODUCTS) {
    assert.ok(
      allHeaderHrefs.includes(`/products/${product.slug}`),
      `Products dropdown missing ${product.name}`,
    )
  }
})

test('all 7 planned products have unique slugs, unique descriptions, valid related links, and clean voice', () => {
  assert.equal(PRODUCTS.length, 7)
  const slugs = new Set<string>()
  const descriptions = new Set<string>()
  const banned = /\b(toxic|narcissist|gaslighting|disorder|spouse|fix your relationship|save your marriage|guarantee)\b/i

  for (const product of PRODUCTS) {
    assert.ok(!slugs.has(product.slug), `duplicate product slug: ${product.slug}`)
    slugs.add(product.slug)
    assert.ok(
      !descriptions.has(product.description),
      `duplicate product description: ${product.slug}`,
    )
    descriptions.add(product.description)
    assert.ok(getRelatedProducts(product).length >= 2, `${product.slug} needs related products`)

    const fullText = [
      product.name,
      product.shortDescription,
      product.headline,
      product.description,
      product.intro,
      product.whenYouWouldUseIt,
      ...product.howItWouldHelp.flatMap((s) => [s.title, s.body]),
      product.exampleMoment.situation,
      product.exampleMoment.usualReaction,
      product.exampleMoment.steadierMove,
      ...product.boundaries,
    ].join(' ')
    assert.ok(!banned.test(fullText), `${product.slug} contains banned term`)
    assert.ok(!fullText.includes('!'), `${product.slug} contains exclamation mark`)
    assert.ok(!fullText.includes('\u2014'), `${product.slug} contains em dash`)
  }
})

test('next.config.ts permanently redirects /safty typo to /safety', () => {
  const cfg = readFileSync('next.config.ts', 'utf8')
  assert.ok(cfg.includes("source: '/safty'"), 'missing /safty redirect source')
  assert.ok(cfg.includes("destination: '/safety'"), 'missing /safety redirect destination')
  assert.ok(cfg.includes('permanent: true'), '/safty redirect should be permanent (308)')
})
