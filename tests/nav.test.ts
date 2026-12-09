import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { FOOTER_NAV, PRIMARY_NAV, live } from '../src/lib/nav'

/**
 * A link in the menu is a promise that the page answers. Nothing in a Next
 * build checks it: a string in an array compiles whether or not a route
 * exists, so a renamed folder leaves a 404 in the header and every test still
 * passes. This is the check that was missing.
 */
function hasRoute(href: string): boolean {
  if (href === '/') return existsSync('src/app/page.tsx')
  return existsSync(`src/app${href}/page.tsx`)
}

for (const [name, items] of [
  ['the header', PRIMARY_NAV],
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
