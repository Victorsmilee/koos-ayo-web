import { expect, test } from '@playwright/test'
import {
  PATHS,
  QUIZ,
  RECURRENCE_GOALS,
  questionsFor,
  SOLO_STATUSES,
  TOTAL_QUESTIONS,
} from '../src/lib/quiz'
import { COACHING_STYLE_META } from '../src/lib/quiz-engine'
import { openWhatHelps, openYourPattern } from './result-lens'

/**
 * The quiz at /your-pattern.
 *
 * These run WITHOUT a database. The quiz saves in the background and never
 * blocks on it, which is deliberate: a save failure must not stop someone
 * finishing. That property is what makes the whole funnel testable here, and
 * the specs that would need credentials are the ones asserting a row landed,
 * which belong with the survey specs rather than here.
 *
 * Counts and option text come from `quiz.ts`, never written out. The quiz is
 * not the instrument and its wording will change; a spec that hardcoded an
 * option would fail on every copy edit and teach everyone to ignore it.
 */

/** Walk from the consent screen to the first question. */
async function start(page: import('@playwright/test').Page, query = '') {
  await page.goto(`/your-pattern${query}`)
  await page.getByRole('button', { name: 'I agree, start' }).click()
  await expect(page.getByText(`1 of ${TOTAL_QUESTIONS}`)).toBeVisible()
}

/** Answer the question on screen by its index in the instrument. */
async function answer(
  page: import('@playwright/test').Page,
  index: number,
  choice = 0,
) {
  const question = QUIZ[index]
  await page.getByText(question.options[choice], { exact: true }).click()
  if (question.multiple) {
    await page.getByRole('button', { name: /Continue|See where to start/ }).click()
  }
}

test('nothing is stored before someone agrees', async ({ page, context }) => {
  // Consent is given by starting, and the notice says nothing is stored before
  // that. The cookie is how a row is identified, so its absence is the
  // observable form of that promise.
  await page.goto('/your-pattern')
  await expect(page.getByRole('button', { name: 'I agree, start' })).toBeVisible()
  expect(
    (await context.cookies()).some((c) => c.name === 'koos-quiz'),
    'a quiz cookie existed before consent',
  ).toBe(false)
})

test('the consent screen says what is kept and links the notice', async ({ page }) => {
  await page.goto('/your-pattern')
  await expect(page.getByText(/No advertising, nothing sold/i)).toBeVisible()
  // The quiz counts starts and finishes, so it must not promise no tracking.
  await expect(page.getByText(/no tracking/i)).toHaveCount(0)
  await expect(page.getByRole('link', { name: /How we handle your answers/i })).toHaveAttribute(
    'href',
    '/en/privacy',
  )
})

test('every question on the partnered path answers through to a result', async ({ page }) => {
  await start(page)
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    await expect(page.getByText(`${i + 1} of ${TOTAL_QUESTIONS}`)).toBeVisible()
    await answer(page, i)
  }
  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()
  await expect(page.getByText('Your pattern reflection')).toBeVisible()
  await openWhatHelps(page)
  await expect(page.getByRole('link', { name: /Save my pattern/i })).toBeVisible()
})

test('the result matches the answers, rather than being decorative', async ({ page }) => {
  /*
   * The single most valuable assertion here. The branching is plain code and
   * easy to reorder, and a result that silently stops following the answers
   * would look completely normal on screen.
   *
   * Updated for Stage 2: the recurrence signal moved from `challenge`, which
   * is retired, to `goal`. The old spec looked `challenge` up by id, got -1,
   * and then never triggered the branch it was testing, so it would have gone
   * on passing against a quiz that had no Playbook route at all.
   */
  const goalIndex = QUIZ.findIndex((q) => q.id === 'goal')
  expect(goalIndex, 'no goal question, so the Playbook has no route').toBeGreaterThan(-1)
  const recurrenceOption = QUIZ[goalIndex].options.findIndex((o) =>
    (RECURRENCE_GOALS as readonly string[]).includes(o),
  )
  expect(recurrenceOption, 'goal has no recurrence option').toBeGreaterThan(-1)

  await start(page)
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    await answer(page, i, i === goalIndex ? recurrenceOption : 0)
  }
  await openWhatHelps(page)
  await expect(page.getByText(PATHS.playbook.name, { exact: true })).toBeVisible()
  await expect(page.getByText(PATHS.interrupt.name, { exact: true })).toHaveCount(0)
})

test('back returns the previous answer rather than losing it', async ({ page }) => {
  await start(page)
  await answer(page, 0)
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()
  await page.getByRole('button', { name: 'Back' }).click()

  await expect(page.getByText(`1 of ${TOTAL_QUESTIONS}`)).toBeVisible()
  // The radio behind the drawn control is the real state. If this is ever
  // false, someone going back has silently lost what they chose.
  await expect(page.getByRole('radio', { name: QUIZ[0].options[0] })).toBeChecked()
})

test('the multi-select question stops at its limit', async ({ page }) => {
  const index = QUIZ.findIndex((q) => q.multiple)
  expect(index, 'no multi-select question in the quiz').toBeGreaterThan(-1)
  const question = QUIZ[index]
  const limit = question.maxSelections ?? question.options.length

  await start(page)
  for (let i = 0; i < index; i++) await answer(page, i)

  for (let i = 0; i < limit; i++) {
    await page.getByText(question.options[i], { exact: true }).click()
  }
  // One past the limit: the remaining options must be unavailable rather than
  // silently accepting a selection the server would then drop.
  await expect(
    page.getByRole('checkbox', { name: question.options[limit] }),
  ).toBeDisabled()
})

test('no analytics or advertising script loads on the quiz', async ({ page }) => {
  // The survey found data security and privacy were respondents' first and
  // second objections. A unit test checks the source; this checks what the
  // browser actually fetched, which is the claim the notice makes.
  const thirdParty: string[] = []
  page.on('request', (r) => {
    const host = new URL(r.url()).host
    if (host && !host.includes('127.0.0.1') && !host.includes('localhost')) {
      thirdParty.push(r.url())
    }
  })
  await start(page)
  await answer(page, 0)
  expect(thirdParty, 'the quiz reached a third-party host').toEqual([])
})

test('the sound is off by default and actually starts when asked', async ({ page }) => {
  // This exists because the first version was silent: it played at 110Hz under
  // a 420Hz low-pass at -27dBFS, and never called resume(). Nothing errored,
  // so nothing caught it. Asserting on the audio graph is the only way to see
  // the difference between "playing quietly" and "not playing".
  await page.addInitScript(() => {
    const w = window as unknown as { __audio?: Record<string, unknown> }
    w.__audio = { created: 0, resumed: 0, oscillators: 0, gains: [] as number[] }
    const Real = window.AudioContext
    class Spy extends Real {
      constructor() {
        super()
        ;(w.__audio as { created: number }).created++
      }
      resume() {
        ;(w.__audio as { resumed: number }).resumed++
        return super.resume()
      }
      createOscillator() {
        ;(w.__audio as { oscillators: number }).oscillators++
        return super.createOscillator()
      }
      createGain() {
        const g = super.createGain()
        const setTarget = g.gain.setTargetAtTime.bind(g.gain)
        g.gain.setTargetAtTime = (v: number, t: number, c: number) => {
          ;(w.__audio as { gains: number[] }).gains.push(v)
          return setTarget(v, t, c)
        }
        return g
      }
    }
    window.AudioContext = Spy as unknown as typeof AudioContext
  })

  await page.goto('/your-pattern')
  const toggle = page.getByRole('button', { name: /Sound/ })
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')

  // Off by default means no context is built at all, not a muted one.
  expect(
    await page.evaluate(() => (window as unknown as { __audio: { created: number } }).__audio.created),
  ).toBe(0)

  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'true')

  const audio = await page.evaluate(
    () =>
      (window as unknown as {
        __audio: { created: number; resumed: number; oscillators: number; gains: number[] }
      }).__audio,
  )
  expect(audio.created, 'no AudioContext was created').toBe(1)
  expect(audio.oscillators, 'no voices were started').toBeGreaterThan(1)
  // Audible, not merely non-zero. 0.045 was the value that produced silence.
  expect(Math.max(...audio.gains), 'the level is below what a phone reproduces').toBeGreaterThanOrEqual(0.08)

  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', 'false')
})

test('the sound is music: it moves on rather than holding one chord', async ({ page }) => {
  // A held chord was the first version and it read as a test signal, which is
  // the opposite of calming. This asserts the thing that makes it music: the
  // harmony changes on its own, and stopping stops the scheduler rather than
  // merely muting it, which would leave notes queued into a closing context.
  test.slow() // one bar is nine seconds, so this one deliberately waits.

  await page.addInitScript(() => {
    const w = window as unknown as { __m: { freqs: number[]; osc: number } }
    w.__m = { freqs: [], osc: 0 }
    const Real = window.AudioContext
    class Spy extends Real {
      createOscillator() {
        const o = super.createOscillator()
        w.__m.osc++
        const start = o.start.bind(o)
        o.start = (t?: number) => {
          w.__m.freqs.push(Math.round(o.frequency.value * 100) / 100)
          return start(t)
        }
        return o
      }
    }
    window.AudioContext = Spy as unknown as typeof AudioContext
  })

  await page.goto('/your-pattern')
  const toggle = page.getByRole('button', { name: /Sound/ })
  await toggle.click()
  await page.waitForTimeout(1500)

  const read = () =>
    page.evaluate(
      () => JSON.parse(JSON.stringify((window as unknown as { __m: unknown }).__m)) as { freqs: number[]; osc: number },
    )

  const first = await read()
  expect(first.osc, 'a chord is more than one voice').toBeGreaterThan(2)

  // Past the bar boundary: the next chord must not be the first one again.
  await page.waitForTimeout(10_000)
  const second = await read()
  const opening = new Set(first.freqs)
  const next = second.freqs.slice(first.freqs.length)
  expect(next.length, 'nothing was scheduled for the next bar').toBeGreaterThan(0)
  expect(
    next.some((f) => !opening.has(f)),
    'the next bar repeated the opening chord, so it is a loop rather than a progression',
  ).toBe(true)

  // Stopping must clear the scheduler, not just drop the volume.
  await toggle.click()
  const atStop = (await read()).osc
  await page.waitForTimeout(10_000)
  expect((await read()).osc, 'the scheduler kept running after stop').toBe(atStop)
})

test('someone single answers the same questions, reworded, and is never asked about a partner', async ({
  page,
}) => {
  /*
   * The bug this exists to catch: the main path asked six questions about a
   * relationship somebody had just said they are not in, ending on options
   * that all begin with "We".
   *
   * Retitled on 22 Dec 2026. The fix used to be a shorter, separate path; it
   * is now the same seventeen questions with three of them reworded, which is
   * what Stage 2 merged. The promise to the person is unchanged and is what
   * this still asserts: nothing on screen assumes a partner.
   */
  await start(page)

  await page.getByText(SOLO_STATUSES[0], { exact: true }).click()
  await page.waitForTimeout(600)

  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  const soloPath = questionsFor({ [QUIZ[0].id]: [SOLO_STATUSES[0]] })
  for (let i = 1; i < TOTAL_QUESTIONS; i++) {
    const q = soloPath[i]
    await expect(page.getByRole('heading', { name: q.text })).toBeVisible()

    const body = await page.locator('main').innerText()
    expect(
      /\byour partner\b/i.test(body),
      `screen ${i + 1} mentions a partner`,
    ).toBe(false)
    expect(/\bwe\b/i.test(body), `screen ${i + 1} says "we"`).toBe(false)

    await page.getByText(q.options[0], { exact: true }).click()
    if (q.multiple) {
      await page.getByRole('button', { name: /Continue|See where to start/ }).click()
    }
    await page.waitForTimeout(450)
  }

  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Past Pattern Reflection' })).toBeVisible()
  await expect(page.getByRole('link', { name: /Save my reflection/i })).toBeVisible()
  const result = await page.locator('main').innerText()
  expect(/\byour partner\b/i.test(result), 'the result mentions a partner').toBe(false)

})

test('changing the first answer re-routes instead of stranding someone', async ({
  page,
}) => {
  // Someone picks single, goes back, picks dating. They must get the main
  // path, not four solo questions followed by a result that does not fit.
  await start(page)
  await page.getByText(SOLO_STATUSES[0], { exact: true }).click()
  await page.waitForTimeout(600)
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()

  await page.getByRole('button', { name: 'Back' }).click()
  await page.getByText(QUIZ[0].options[0], { exact: true }).click()
  await page.waitForTimeout(600)
  await expect(page.getByText(`2 of ${TOTAL_QUESTIONS}`)).toBeVisible()
})

test('the starting point says what you get, and settles rather than pulsing', async ({
  page,
}) => {
  await start(page)
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()

  const panel = page.getByText('Your starting point').locator('..')
  await expect(panel).toBeVisible()

  // The name, what it does, and three concrete things, all on screen.
  const text = await panel.innerText()
  const chosen = Object.values(PATHS).find((p) => text.includes(p.name))
  expect(chosen, 'no product name on the card').toBeTruthy()
  expect(text).toContain(chosen!.does)
  for (const line of chosen!.gives) expect(text).toContain(line)

  // It arrives, then stops. Two reads a second apart must be identical: a
  // pulsing panel would differ, and would need a control to stop it.
  await page.waitForTimeout(1200)
  const first = await panel.evaluate((el) => getComputedStyle(el).opacity)
  await page.waitForTimeout(1200)
  const second = await panel.evaluate((el) => getComputedStyle(el).opacity)
  expect(first).toBe(second)
  expect(Number(first)).toBe(1)
})

/* -------------------------------------------------------------------------
 * The returning-account CTA, 11 Dec 2026.
 *
 * The site cannot read the app's session across origins, so the app tells it
 * in the link. These run the quiz through to the result both ways, because
 * the whole point is what a person actually reads at the end.
 * ---------------------------------------------------------------------- */

test('without the hint, the result offers Save my pattern and a way back in', async ({
  page,
}) => {
  await start(page)
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()

  await openWhatHelps(page)
  await expect(
    page.getByRole('link', { name: /Save my pattern/i }),
  ).toBeVisible()
  await expect(page.getByText(/Already have an account\?/i)).toBeVisible()
  // `.last()` is the bottom of the card; the top bar has the same two names.
  const top = page.getByTestId('result-account-top')
  await expect(page.getByRole('link', { name: /^Log in$/i }).last()).toBeVisible()

  // Product Owner, 30 Dec 2026: "Create an account" in the sentence is a
  // link, and every door on the card names which side of the app's card it
  // opens on, so someone new meets "Create your account", not "Welcome back".
  const inSentence = page.getByRole('link', { name: 'Create an account', exact: true }).last()
  await expect(inSentence).toBeVisible()
  expect(new URL((await inSentence.getAttribute('href'))!).searchParams.get('mode')).toBe('create')
  const save = page.getByRole('link', { name: /Save my pattern/i })
  expect(new URL((await save.getAttribute('href'))!).searchParams.get('mode')).toBe('create')
  const logIn = page.getByRole('link', { name: /^Log in$/i }).last()
  expect(new URL((await logIn.getAttribute('href'))!).searchParams.get('mode')).toBe('login')

  // And the same two doors at the top of the result, Create first, so nobody
  // scrolls the whole reflection to find them (Product Owner, 30 Dec 2026).
  const topLinks = top.getByRole('link')
  await expect(topLinks).toHaveText(['Create an account', 'Log in'])
  expect(await topLinks.nth(0).getAttribute('href')).toBe(await inSentence.getAttribute('href'))
  expect(await topLinks.nth(1).getAttribute('href')).toBe(await logIn.getAttribute('href'))
  const box = await top.boundingBox()
  const heading = await page.getByRole('heading', { level: 1 }).boundingBox()
  expect(box!.y, 'the account links are not above the headline').toBeLessThan(heading!.y)
  for (const link of await topLinks.all()) {
    expect((await link.boundingBox())!.height, 'tap target').toBeGreaterThanOrEqual(44)
  }

  // Dismissing the handoff keeps the full pattern reflection accessible.
  await page.getByRole('button', { name: 'Not right now' }).click()
  await expect(page.getByRole('button', { name: 'Show save options' })).toBeVisible()
  await page.getByRole('button', { name: 'Show save options' }).click()
  await openWhatHelps(page)
  await expect(page.getByRole('link', { name: /Save my pattern/i })).toBeVisible()
})

test('with the app hint, it stops asking for a second account', async ({ page }) => {
  await start(page, '?from=app')
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  await expect(page.getByText('Where to start')).toBeVisible()

  await openWhatHelps(page)
  await expect(
    page.getByRole('link', { name: /Connect this to your account/i }),
  ).toBeVisible()
  const result = await page.locator('main').innerText()
  expect(
    /Create an account/i.test(result),
    'someone who has an account was asked to make another',
  ).toBe(false)  // At the top, only the way back in.
  await expect(page.getByTestId('result-account-top').getByRole('link')).toHaveText(['Log in'])
})

test('an unknown hint value changes nothing', async ({ page }) => {
  // The hint can only soften the ask. Anything that is not the agreed value
  // has to leave the page exactly as a stranger would find it.
  await start(page, '?from=somewhere-else')
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  await expect(
    page.getByRole('link', { name: /Save my pattern/i }),
  ).toBeVisible()
})

test('both links carry the claim token, so neither path loses the answers', async ({
  page,
}) => {
  await start(page, '?from=app')
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  const href = await page
    .getByRole('link', { name: /Connect this to your account/i })
    .getAttribute('href')
  expect(href).toContain('app.koos-ayo.com/signin')
  // Someone the app sent here has an account: the card opens on Log in.
  expect(new URL(href!).searchParams.get('mode')).toBe('login')
})

test('high-distress answers trigger wellbeing check and safety override suppresses message softening', async ({
  page,
}) => {
  await start(page)
  const idx = (id: string) => QUIZ.findIndex((q) => q.id === id)
  const stateIdx = idx('state')
  const escalatesIdx = idx('escalates')
  const repairIdx = idx('repair')
  const strengthIdx = idx('strength')
  const whenIdx = idx('when')

  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    let choice = 0
    if (i === stateIdx) choice = 3 // Harder than it has been
    if (i === escalatesIdx) choice = 0 // Almost always
    if (i === repairIdx) choice = 4 // It stays in the air for days
    if (i === strengthIdx) choice = 4 // Not sure right now
    if (i === whenIdx) choice = 2 // Before I send a message I might regret
    await answer(page, i, choice)
  }

  await expect(page.getByText('Gentle wellbeing check')).toBeVisible()
  await expect(
    page.getByRole('button', { name: 'Start with personal boundaries' }),
  ).toBeVisible()

  // Selecting explicit safety concern enters Boundary & Safety First mode
  // and removes Before You Send message-softening prompts immediately.
  await page.getByRole('button', { name: 'Not sure or sometimes unsafe' }).click()
  await expect(
    page.getByRole('heading', { name: 'Your safety and steadiness come first' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: /Open free safety resources/i }),
  ).toHaveAttribute('href', '/en/safety')
  await expect(page.getByText('The same point, without the part that wounds')).toHaveCount(0)
})

test('guided interactive reflection adapts to Q12 style and accuracy refinement updates live', async ({
  page,
}) => {
  /*
   * Updated for Stage 2, 22 Dec 2026. The quiz no longer asks how someone
   * wants to be coached: `guide` is retired and became an account setting, so
   * a fresh result opens on the default style rather than a chosen one. The
   * old spec picked index 1 on `guide`; with the question gone that index fell
   * on an unrelated question and the tab assertion below was checking a tab
   * nothing had selected.
   *
   * What still matters, and is still asserted: the reflection renders, its
   * steps complete, the guided back-and-forth runs, and the accuracy lens
   * refines live.
   */
  await start(page)
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    await answer(page, i, 0)
  }

  await openWhatHelps(page)
  await expect(page.getByRole('heading', { name: 'Before You Respond' })).toBeVisible()
  /* The default style, which is what a v2 result carries. */
  await expect(
    page.getByRole('tab', { name: COACHING_STYLE_META.questions.shortLabel }),
  ).toHaveAttribute('aria-selected', 'true')

  // Complete all 3 interactive steps before sign-up
  /*
   * The step checklist belongs to the 'Clear steps' format, and the quiz no
   * longer chooses a format: `guide` is retired, so a fresh result opens on
   * 'Short questions', which is a prompt chooser and has no steps to tick.
   * The tab is therefore selected here, which is what a person now does.
   */
  await page.getByRole('tab', { name: COACHING_STYLE_META.steps.shortLabel }).click()
  /* Scoped to the reflection section: aria-pressed alone also matches the
   * Sound toggle further down the result, which an unscoped selector counted
   * as an extra step and then hung waiting for. */
  const reflection = page.locator('section[aria-labelledby="guided-reflection-heading"]')
  const unpressed = reflection.locator('button[aria-pressed="false"]:visible')
  const stepCount = await unpressed.count()
  expect(stepCount, 'the Clear steps format has no steps to complete').toBeGreaterThan(0)
  /* Always click the FIRST remaining step: the panel re-renders on each press,
   * so an index captured up front goes stale. */
  for (let i = 0; i < stepCount; i++) {
    await unpressed.first().click()
    await page.waitForTimeout(150)
  }
  await expect(page.getByText(`${stepCount} of ${stepCount} done`)).toBeVisible()

  // Switch to Guided back-and-forth and complete a 3-turn private reflection
  await page.getByRole('tab', { name: 'Guided back-and-forth' }).click()
  await page.getByRole('button', { name: 'A tense text while we are apart' }).click()
  await page.getByRole('button', { name: 'Fire back or explain my side immediately' }).click()
  await page
    .getByRole('button', {
      name: 'I want to talk about this properly once we both have ten quiet minutes.',
    })
    .click()
  await expect(page.getByText('What you just clarified')).toBeVisible()

  // Accuracy feedback ("Partly") unlocks live client-side refinement lens.
  // It lives in the first lens, which the guided exercise above hid.
  await openYourPattern(page)
  await page.getByRole('button', { name: 'Partly', exact: true }).click()
  await page
    .getByRole('button', { name: 'More about pulling back or going quiet' })
    .click()
  await expect(
    page.getByText(/Viewed through that lens, the core strain/i),
  ).toBeVisible()
})

/** The sign-up link on the result, decoded. */
async function signUpLink(page: import('@playwright/test').Page) {
  for (let i = 0; i < TOTAL_QUESTIONS; i++) await answer(page, i)
  await openWhatHelps(page)
  const href = await page.getByRole('link', { name: /Save my pattern/i }).first().getAttribute('href')
  return new URL(href ?? '')
}

test('a plan picked on /pricing is carried to sign-up and opens Plan & Billing', async ({ page }) => {
  // Product Owner request, 29 Dec 2026. `next` is the page the app opens
  // after sign-in; every sign-in route already keeps it.
  await start(page, '?plan=soul&period=yearly')
  const link = await signUpLink(page)
  expect(link.origin + link.pathname).toBe('https://app.koos-ayo.com/signin')
  expect(link.searchParams.get('next')).toBe('/account?section=billing&plan=soul&period=yearly')
})

test('Free, a made-up plan and no plan all sign up exactly as before', async ({ page }) => {
  for (const query of ['?plan=free', '?plan=gold&period=yearly', '']) {
    await start(page, query)
    const link = await signUpLink(page)
    expect(link.searchParams.get('next'), query || 'no plan').toBeNull()
  }
})

