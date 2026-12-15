import type { Page } from '@playwright/test'

/**
 * The result screen is read through two lenses. "What helps" holds the
 * practical blocks, the starting point and the account handoff, and it is a
 * tab panel, so its content is `hidden` until the lens is opened.
 *
 * Specs that assert on that half call this first. It is addressed by id
 * rather than by label, because the label is translated into six languages
 * and the i18n spec runs this in Spanish.
 *
 * In safety-first mode the tabs are not rendered at all and everything is
 * already visible, so this is a no-op rather than a failure.
 */
export async function openWhatHelps(page: Page) {
  const tab = page.locator('#result-tab-helps')
  if (await tab.isVisible().catch(() => false)) {
    await tab.click()
  }
}
