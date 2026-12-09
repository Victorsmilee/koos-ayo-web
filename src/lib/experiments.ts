/**
 * Split testing, defined in one place.
 *
 * HOW A VARIANT IS CHOSEN AND WHY IT STICKS
 * Assignment happens once, in middleware, and is written to a cookie. A person
 * who sees one headline, leaves, and comes back must see the same headline:
 * otherwise the test measures confusion rather than preference, and a single
 * visitor can be counted on both sides.
 *
 * HOW A RESULT IS READ
 * Two ways, deliberately.
 *
 * 1. A Vercel Analytics custom event, which gives a dashboard.
 * 2. The variant is written onto the visitor's `quiz_responses` row, so the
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

/** The cookie holding every assignment, as `exp-id:variant` pairs. */
export const EXPERIMENT_COOKIE = 'koos-exp'

/** Six months. Long enough that a returning visitor is not re-rolled. */
export const EXPERIMENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 182

/**
 * Pick a variant.
 *
 * `crypto.getRandomValues` rather than `Math.random`: this runs in middleware
 * on the edge, and an even split is the one property the whole test rests on.
 */
export function assignVariant(): VariantId {
  const buf = new Uint8Array(1)
  crypto.getRandomValues(buf)
  return VARIANTS[buf[0] % VARIANTS.length]
}

/** Parse the cookie. Unknown ids and bad variants are dropped, not trusted. */
export function parseAssignments(raw: string | undefined): Map<string, VariantId> {
  const out = new Map<string, VariantId>()
  if (!raw) return out
  for (const pair of raw.split(',')) {
    const [id, variant] = pair.split(':')
    if (!id || !variant) continue
    if (!(VARIANTS as readonly string[]).includes(variant)) continue
    if (!Object.values(EXPERIMENTS).some((e) => e.id === id)) continue
    out.set(id, variant as VariantId)
  }
  return out
}

export function serialiseAssignments(map: Map<string, VariantId>): string {
  return [...map.entries()].map(([id, v]) => `${id}:${v}`).join(',')
}

/**
 * The variant for one experiment, for a page to read.
 *
 * Falls back to 'a' when nothing is assigned, so a crawler, a person with
 * cookies disabled, or a prerendered page all see the control rather than a
 * blank. A test that silently shows nothing is worse than a test with a
 * slightly under-counted B.
 */
export function variantFor(
  key: ExperimentKey,
  raw: string | undefined,
): VariantId {
  return parseAssignments(raw).get(EXPERIMENTS[key].id) ?? 'a'
}
