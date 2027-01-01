import { expect, test } from '@playwright/test'

/**
 * Everything here runs without a database. The survey cannot advance past the
 * intro without saving, so these cover the paths that store nothing: the intro,
 * the consent decline, the theme, and the privacy notice.
 */

test('the intro names the study and links the privacy notice', async ({ page }) => {
  await page.goto('/whatdoyouthink')
  await expect(page.getByRole('heading', { name: 'The AYO Relationship Study' })).toBeVisible()
  await expect(page.getByRole('link', { name: /privacy/i }).first()).toBeVisible()
})

test('the privacy notice opens in a new tab, so the survey is not lost', async ({ page }) => {
  await page.goto('/whatdoyouthink')
  const link = page.getByRole('link', { name: /privacy notice/i })
  await expect(link).toHaveAttribute('target', '_blank')
  // Without noopener the opened page can reach back through window.opener.
  await expect(link).toHaveAttribute('rel', /noopener/)
  // Announced, not silent: a link that spawns a tab without saying so is
  // disorienting for screen reader users.
  await expect(link).toContainText(/opens in a new tab/i)
})

test('the navigation stays reachable without scrolling to the end', async ({
  page,
}, testInfo) => {
  // The whole point of the sticky footer. Unprovable by reading the code, and
  // it only matters on a phone, where the intro is several screens long.
  test.skip(testInfo.project.name !== 'phone', 'phone viewport only')

  await page.goto('/whatdoyouthink')
  const next = page.getByRole('button', { name: /start|next|finish/i }).first()

  // Visible at the top, before any scrolling.
  await expect(next).toBeInViewport()

  // Still visible halfway down, which is where someone answering question 1
  // actually is.
  await page.mouse.wheel(0, 600)
  await expect(next).toBeInViewport()

  // And at the very bottom it settles into the flow rather than floating, so
  // nothing is left permanently hidden behind it. Content passing under the
  // bar mid-scroll is how sticky works; content still under it when you have
  // scrolled as far as you can is a bug.
  await page.keyboard.press('End')
  // Wait for the scroll to settle. Measuring mid-scroll reports an overlap that
  // is not there, which is what the first version of this check did.
  await page.waitForFunction(
    () => window.scrollY + window.innerHeight >= document.body.scrollHeight - 2,
  )
  await expect(next).toBeInViewport()

  const overlap = await page.evaluate(() => {
    const bar = document.querySelector('.sticky')
    if (!bar) return null
    // Paragraphs inside the bar trivially overlap it, so only the page content
    // counts. This caught out the first version of this check.
    const content = [...document.querySelectorAll('p')].filter((el) => !bar.contains(el))
    const last = content.pop()
    if (!last) return null
    return last.getBoundingClientRect().bottom > bar.getBoundingClientRect().top
  })
  expect(overlap, 'the last paragraph is hidden behind the sticky bar').toBe(false)
})

test('the privacy box carries the Article 9 and publication wording', async ({ page }) => {
  // Both are consent-bearing. If either disappears the survey cannot lawfully
  // run, so this is a launch check as much as a UI one.
  await page.goto('/whatdoyouthink')
  await expect(page.getByText(/sensitive personal data under GDPR/i)).toBeVisible()
  await expect(page.getByText(/publish anonymous summary statistics/i)).toBeVisible()
})

test('declining consent ends the survey and stores nothing', async ({ page }) => {
  await page.goto('/whatdoyouthink')
  await page.getByText('No (thank you, the survey ends here)').click()
  await page.getByRole('button', { name: /finish/i }).click()
  await expect(page.getByText(/thank you/i).first()).toBeVisible()
  // Nothing was saved, so no progressive-save cookie should exist.
  const cookies = await page.context().cookies()
  expect(cookies.find((c) => c.name === 'koos_rid')).toBeUndefined()
})

test('the privacy notice shows a complete controller address', async ({ page }) => {
  await page.goto('/privacy')
  await expect(page.getByText(/Paldiski mnt 227c, 13520 Tallinn/)).toBeVisible()
  await expect(page.getByText(/TEAM TO CONFIRM/)).toHaveCount(0)
})

test('a chosen theme survives a reload with no flash of the wrong one', async ({ page }) => {
  // The toggle cycles system, light, dark: three modes but only two outcomes,
  // so one click can legitimately leave data-theme unchanged. Click until it
  // moves rather than assuming the first one does.
  await page.goto('/whatdoyouthink')
  const html = page.locator('html')
  const toggle = page.getByRole('button', { name: /theme|light|dark|system/i }).first()

  const before = await html.getAttribute('data-theme')
  let after = before
  for (let i = 0; i < 3 && after === before; i++) {
    await toggle.click()
    after = await html.getAttribute('data-theme')
  }
  expect(after).not.toBe(before)

  await page.reload()
  // Read with no waiting: the blocking inline script must have set the theme
  // before first paint, which is the whole point of it not being an effect.
  expect(await html.getAttribute('data-theme')).toBe(after)
})

test('on a desktop the theme toggle sits beside the language selector, not by the quiz CTA', async ({
  page,
}, testInfo) => {
  // Product Owner feedback, 31 Dec 2026: the toggle used to live a row down,
  // next to "Discover your pattern". It now shares the quiet row above with
  // the language picker at this width, the two "how this page looks"
  // controls together rather than apart.
  test.skip(testInfo.project.name !== 'desktop', 'desktop header layout only')

  await page.goto('/')
  const quietRow = page.locator('header > div').first()
  await expect(quietRow.getByRole('button', { name: /theme|light|dark|system/i })).toBeVisible()
  await expect(quietRow.getByRole('button', { name: /language|EN/i }).first()).toBeVisible()
})

test('the privacy notice names the registered company as controller', async ({ page }) => {
  // INF-103, the change of controller on 27 Oct 2026. The published notice and
  // docs/gdpr/ropa.md in the private repo must name the same entity, because a
  // regulator compares them. This is the published half of that pair.
  await page.goto('/privacy')
  await expect(
    page.getByText(/The data controller is Eben EIO Global OÜ/),
  ).toBeVisible()
  // The previous controller survives only as a dated record of the change, so
  // nobody reading the notice can think it was always the company.
  await expect(page.getByText(/27 October 2026/)).toBeVisible()
  await expect(
    page.getByText(/Intellectual property rights in the service are owned by/),
  ).toBeVisible()
})

test('the footer carries the logo, the copyright and the operating company', async ({
  page,
}) => {
  await page.goto('/')
  const legal = page.getByTestId('site-footer-legal')
  await expect(legal).toBeVisible()
  await expect(legal).toContainText('Koos Ayo')
  await expect(legal).toContainText('Developed and operated by Eben EIO Global OÜ')

  // The wordmark sizes itself in em by default, which at 14px footer type lands
  // it near 99px wide, under the 120px minimum in
  // docs/brand/foundations/usage.md. Only a render catches that, so measure it
  // rather than trusting the class.
  const wordmark = legal.locator('svg[aria-label="KOOS-AYO"]')
  await expect(wordmark).toBeVisible()
  const box = await wordmark.boundingBox()
  expect(box).not.toBeNull()
  expect(box!.width).toBeGreaterThanOrEqual(120)
})

test('the wordmark keeps its joy rays at every viewport, phone included', async ({
  page,
}) => {
  // The rays were hidden below the `sm` breakpoint, so every phone rendered
  // KOOS-AYO without the halo that is the `ayo`, joy, half of the name, while
  // desktop kept it. The brand rule in docs/brand/foundations/usage.md drops
  // the rays below a RENDERED width of 120px, and a viewport width does not
  // measure that: the header mark is 124px wide at 390px and at 1440px alike.
  //
  // This runs in both projects, so it asserts the phone and the desktop case
  // in one test and fails on the phone alone if the breakpoint ever returns.
  await page.goto('/')
  const mark = page.locator('header svg[aria-label="KOOS-AYO"]').first()
  await expect(mark).toBeVisible()

  const rays = mark.locator('.koos-halo')
  await expect(rays).toHaveCount(1)
  await expect(rays).toBeVisible()
  expect(await rays.locator('path').count()).toBe(6)

  // Visible is not enough: `display:none` on the group would still leave the
  // paths in the DOM, and a zero-size box is how the bug would read.
  const box = await rays.boundingBox()
  expect(box).not.toBeNull()
  expect(box!.width).toBeGreaterThan(0)
  expect(box!.height).toBeGreaterThan(0)
})

test('the privacy notice names the processors that actually run the site', async ({
  page,
}) => {
  // The host moved to Vercel on 28 Oct 2026. A notice naming a processor that
  // no longer touches the data is not a stale document, it is an inaccurate
  // disclosure, and it must match docs/gdpr/ropa.md in the private repo
  // because a regulator compares the two.
  await page.goto('/privacy')
  const section = page.getByText('Who else can see it').locator('..')
  await expect(section).toContainText('Vercel Inc.')
  await expect(section).toContainText('Frankfurt')
  await expect(section).toContainText('Supabase')
  // Decommissioned. Neither may reappear here without the ROPA moving too.
  await expect(section).not.toContainText('Hetzner')
  await expect(section).not.toContainText('Cloudflare')
  // The storage claim stays true and must stay narrow: storage is Supabase,
  // in the EU. It is the handling that crosses a border, and that is stated.
  await expect(section).toContainText('standard contractual clauses')
})

test('the results page withholds figures while the study is open', async ({ page }) => {
  // The methodological rule, visible rather than only in a test. Publishing
  // results during collection biases later respondents, worst of all on
  // willingness to pay, which is the hardest signal in the instrument to get.
  await page.goto('/results')
  await expect(
    page.getByRole('heading', { name: 'What the research found' }),
  ).toBeVisible()
  await expect(
    page.getByRole('heading', { name: 'The study is still running' }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: /take part/i })).toBeVisible()

  // The method note is on the page in both states, because a results page that
  // does not say what it left out invites being read as the whole picture.
  const method = page.getByText('How to read this').locator('..')
  await expect(method).toContainText('faith or religion is not published')
  await expect(method).toContainText('Nothing anyone typed appears here')
})

test('the results page is reachable from the home page', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Research results' }).click()
  await expect(page).toHaveURL(/\/results$/)
})
