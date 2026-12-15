import { expect, type Page } from '@playwright/test'

/**
 * The result screen is read through two lenses. "What helps" holds the
 * practical blocks, the starting point and the account handoff, and it is a
 * tab panel, so its content is `hidden` until that lens is opened.
 *
 * Specs that assert on that half call this first.
 *
 * It waits for the result to arrive rather than sampling once. The last
 * question advances after a deliberate 320ms pause (see quiz-client.tsx), so
 * a helper that asks "is the tab visible?" the instant the final option is
 * clicked gets `false`, does nothing, and leaves the caller to time out five
 * seconds later against content that was never going to appear. That is
 * exactly what the first version of this file did.
 *
 * The tab is addressed by id, not by label: the label is translated into six
 * languages and the i18n spec runs this in Spanish.
 */
async function openLens(page: Page, tabId: string, paneId: string) {
  // The result is on screen once its first pane is in the DOM.
  await expect(page.locator('#result-pane-pattern')).toBeAttached({
    timeout: 15_000,
  })

  const tab = page.locator(`#${tabId}`)
  if ((await tab.count()) === 0) {
    // Safety-first mode renders no tabs and hides nothing, so there is
    // genuinely nothing to open. Any other reason for the tab being absent
    // is a real failure, and the caller's own assertion will report it.
    return
  }

  await expect(tab).toBeVisible({ timeout: 5_000 })
  await tab.click()
  await expect(page.locator(`#${paneId}`)).toBeVisible({ timeout: 5_000 })
}

/** The second lens: practical blocks, guided exercise, account handoff. */
export async function openWhatHelps(page: Page) {
  await openLens(page, 'result-tab-helps', 'result-pane-helps')
}

/**
 * The first lens: why you got this, the accuracy check and refinement, the
 * strength reflection.
 *
 * Specs that assert across both lenses need this, because opening the second
 * one hides the first. Two tests do exactly that: they read the practical
 * blocks and then go back for the "Did this feel accurate?" control.
 */
export async function openYourPattern(page: Page) {
  await openLens(page, 'result-tab-pattern', 'result-pane-pattern')
}
