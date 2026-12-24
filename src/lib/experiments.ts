/**
 * Split testing, defined in one place.
 *
 * HOW A VARIANT IS CHOSEN, AND WHY IT NO LONGER STICKS
 * Product Owner decision, 24 Dec 2026. The variant is drawn afresh on every
 * home page view and nothing is stored on the visitor's device. It used to
 * be written to a six-month cookie, `koos-exp`, which is not strictly
 * necessary and so, under the ePrivacy rule on storing things in a browser,
 * would have needed consent and a banner.
 *
 * The cost, taken knowingly: a returning visitor can see the other headline,
 * so the test compares page views rather than people. For a headline that
 * decides whether someone clicks through on this visit, that is the unit
 * that matters.
 *
 * The letter travels with the click instead, as `?v=` on the quiz link, so the
 * quiz can record which headline sent someone, in memory, on that visit only.
 *
 * HOW A RESULT IS READ
 * Two ways, deliberately.
 *
 * 1. A Vercel Analytics custom event, which gives a dashboard.
 * 2. The variant from the quiz link is written onto the visitor's
 *    `quiz_responses` row, so the
 *    conversion that actually matters (started the quiz, finished it) is
 *    answerable in SQL from data we already hold.
 *
 * The second exists because a split test whose only record lives in a
 * third-party dashboard is a test you cannot re-ask a question of later, and
 * because custom events are a paid feature on some Vercel plans. The SQL path
 * works on every plan and keeps the numbers in the EU alongside the answers.
 *
 * WHAT IS NEVER PART OF A VARIANT
 * The questions, the options, the result logic, the privacy copy and the
 * consent screen. Those are a measuring instrument and a legal notice. Testing
 * a headline is marketing; testing the wording of a consent screen is running
 * an experiment on whether people notice what they are agreeing to.
 */

export type VariantId = 'a' | 'b'

export const VARIANTS: readonly VariantId[] = ['a', 'b']

export type Experiment = {
  id: string
  /** What the test is actually asking. Written down so results are readable. */
  question: string
  /** The behaviour that counts as a win. */
  success: string
}

/**
 * The live experiments.
 *
 * One at a time, on purpose. Two overlapping tests on the same funnel means
 * neither result is attributable without more traffic than this site will see
 * for months.
 */
export const EXPERIMENTS = {
  heroHeadline: {
    id: 'hero-headline',
    question:
      'Does leading with the promise (understand your relationship) or with ' +
      'the problem (it is not what happens, it is how we respond) send more ' +
      'people into the quiz?',
    success: 'Quiz started from the homepage',
  },
} as const satisfies Record<string, Experiment>

export type ExperimentKey = keyof typeof EXPERIMENTS

/**
 * The split-test cookie's name until 24 Dec 2026. Kept only so middleware can
 * expire it in browsers that still hold it; nothing sets it any more.
 */
export const RETIRED_EXPERIMENT_COOKIE = 'koos-exp'

/** The quiz link carries the headline's letter in this query parameter. */
export const VARIANT_PARAM = 'v'

/**
 * Pick a variant.
 *
 * `crypto.getRandomValues` rather than `Math.random`: this runs on every home page
 * render, and an even split is the one property the whole test rests on.
 */
export function assignVariant(): VariantId {
  const buf = new Uint8Array(1)
  crypto.getRandomValues(buf)
  return VARIANTS[buf[0] % VARIANTS.length]
}

/**
 * The letter from a quiz link, for the quiz to record. Anything other than one
 * of the two letters is dropped, never stored: a URL is visitor-controlled.
 */
export function variantFromParam(raw: string | null | undefined): VariantId | undefined {
  return raw && (VARIANTS as readonly string[]).includes(raw) ? (raw as VariantId) : undefined
}
