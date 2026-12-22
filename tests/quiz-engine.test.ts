import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { EVENTS } from '../src/lib/events'
import { PATTERN_QUIZ_QUESTIONS } from '../src/lib/pattern-quiz'
import {
  QUESTIONS,
  SCENARIO_IDS,
  SOLO_STATUSES,
  questionsFor,
  resultPath,
  whyYouGotThis,
  type QuizAnswers,
} from '../src/lib/quiz'
import {
  COACHING_STYLE_META,
  REFINEMENT_ANGLES,
  assessDistress,
  buildExerciseConfig,
  buildPatternMirror,
  coachingStyleFromAnswers,
  resolveSafetyTier,
} from '../src/lib/quiz-engine'

/*
 * Build a v2 answer set: every scenario answered, `lean` winning outright
 * unless `overrides` says otherwise. Written once here because three tests
 * need it and hand-writing seventeen answers per test is how a payload drifts
 * out of step with the instrument without anything failing.
 */
function scenarioAnswers(
  lean: string,
  extra: QuizAnswers = {},
  overrides: Record<string, string> = {},
): QuizAnswers {
  const answers: Record<string, string[]> = {}
  for (const q of PATTERN_QUIZ_QUESTIONS) {
    const want = overrides[q.id] ?? lean
    const option = q.options.find((o) => o.pattern === want) ?? q.options[0]
    answers[q.id] = [option.label]
  }
  return { ...answers, ...extra } as QuizAnswers
}

test('no question or option puts the blame on "we"', () => {
  /*
   * This replaces the `strength` question's individual-agency guard, retired
   * with the question on 22 Dec 2026. The rule it was protecting outlives it
   * and is the whole reason the scenarios were written: a quiz someone takes
   * alone should ask what THEY do, not invite them to describe a joint
   * failing they can only guess at.
   *
   * It is checked on the partnered path, where "we" is at least truthful. The
   * solo path has a stricter test of its own in tests/quiz.test.ts, which
   * forbids "we" outright.
   */
  const partnered = questionsFor({ [QUESTIONS[0].id]: ['Dating someone'] })
  for (const q of partnered) {
    if (!SCENARIO_IDS.includes(q.id)) continue
    for (const option of q.options) {
      assert.ok(
        !/^We\b/.test(option),
        `${q.id} offers "${option}", which describes a couple rather than a person`,
      )
    }
  }
})

test('every scenario takes exactly one answer', () => {
  /*
   * Not a style rule. `patternFromAnswers` tallies every selected option, so a
   * scenario that allowed two picks would let one question vote twice and
   * quietly outweigh the other eleven.
   *
   * `when` stays multi-select at up to two, which is safe: it is a context
   * question about what someone wants from KooS and is never tallied.
   */
  for (const q of QUESTIONS) {
    if (SCENARIO_IDS.includes(q.id)) {
      assert.ok(!q.multiple, `${q.id} is a scenario and must take one answer`)
      continue
    }
    if (q.multiple) {
      assert.equal(q.id, 'when', `${q.id} is multi-select; only 'when' may be`)
      assert.equal(q.maxSelections, 3, "the limit is the one the instrument sets")
    }
  }
})

test('buildPatternMirror reads the scenarios back, and names a blend as a blend', () => {
  /*
   * Rewritten on 22 Dec 2026. It used to feed two picks into `reaction` and
   * `trigger` and check both survived into the prose. Those questions are
   * retired and the scenarios take one answer each, so the thing worth
   * protecting is different: the summary must still say something a person
   * could recognise, drawn from what they actually tapped, rather than falling
   * back to "the pattern that shows up most often is X".
   */
  const answers = scenarioAnswers('protective_withdrawal', {
    status: ['In a committed relationship'],
    timing: ['Over text, while we are apart'],
  })

  const primary = resultPath(answers)
  const mirror = buildPatternMirror(answers, primary, 'default')
  assert.equal(mirror.track, 'partnered')
  assert.ok(
    !/the pattern that shows up most often is/.test(mirror.summary),
    `the summary fell through to the generic sentence: ${mirror.summary}`,
  )
  assert.ok(mirror.summary.includes('over text while you are apart'))
  assert.ok(mirror.confidenceNote.includes('not a diagnosis'))
  assert.ok(mirror.confidenceNote.includes('not therapy'))

  /* One pattern answered twelve times out of twelve is not a blend. */
  assert.equal(mirror.coOccurringNote, null)

  const reasons = whyYouGotThis(answers, primary)
  assert.ok(reasons.length > 0, 'a result with no stated reason is a horoscope')
  assert.ok(
    reasons.every((r) => typeof r === 'string' && r.length > 0),
    'every reason must be readable',
  )
})

test('a genuine blend is named as one', () => {
  /*
   * The replacement for the old co-occurring note, and a better test than it
   * was: the scenarios can show a real split, where two tendencies came out
   * about equally across twelve situations. Ticking two boxes on one question
   * never showed that.
   */
  const half: Record<string, string> = {}
  for (const [i, q] of PATTERN_QUIZ_QUESTIONS.entries()) {
    if (i % 2 === 0) half[q.id] = 'quick_defence'
  }
  const answers = scenarioAnswers('protective_withdrawal', {
    status: ['In a committed relationship'],
  }, half)

  const mirror = buildPatternMirror(answers, resultPath(answers), 'default')
  assert.ok(mirror.coOccurringNote, 'a six-six split must be named as a blend')
  assert.ok(
    !/\b(we|our)\b/i.test(mirror.coOccurringNote),
    'the blend note must not describe a couple',
  )
})

test('solo Pattern Mirror and exercise never mention your partner and adapt cleanly', () => {
  const answers: QuizAnswers = {
    status: [SOLO_STATUSES[0]],
    soloLooking: ['The same argument, over and over', 'Drifting apart without a row'],
    soloReaction: ['Explained myself, or defended my side', 'Went quiet, or walked away'],
    soloPattern: ['Yes, more than once'],
    soloTrigger: ['Feeling unheard or dismissed'],
    soloRepair: ['It was never mentioned again'],
    soloStrength: ['I could not say yet'],
    soloGoal: ['Prepare myself for a healthier future relationship'],
  }

  const primary = resultPath(answers)
  const mirror = buildPatternMirror(answers, primary, 'quiet_distance')
  assert.equal(mirror.track, 'solo')
  assert.ok(mirror.refinementNote && mirror.refinementNote.length > 20)
  assert.ok(mirror.strengthTitle.includes('do not have to name'))

  const config = buildExerciseConfig(answers, primary)
  assert.equal(config.title, 'Past Pattern Reflection')
  assert.equal(config.showMessageCheck, false)
  assert.equal(config.showEarlySignalsCheck, true)

  const combined = [
    mirror.headline,
    mirror.summary,
    mirror.coOccurringNote ?? '',
    mirror.refinementNote ?? '',
    mirror.confidenceNote,
    mirror.strengthTitle,
    mirror.strengthBody,
    config.title,
    config.subtitle,
    ...config.questions.flatMap((q) => [q.prompt, ...q.starters]),
    ...config.steps.flatMap((s) => [s.title, s.detail]),
    ...config.practical.flatMap((p) => [p.title, p.example, p.why]),
  ].join(' ')

  assert.ok(!/\byour partner\b/i.test(combined), 'solo output must never mention your partner')
  assert.ok(!combined.includes('\u2014'), 'no em dashes allowed')
  assert.ok(!combined.includes('!'), 'no exclamation marks allowed')
})

test('high-distress routing triggers wellbeing check and explicit concern elevates to safety_first', () => {
  /*
   * Rewritten on 22 Dec 2026 for the Stage 2 inputs, and this is the test that
   * made the rewrite of `assessDistress` non-optional.
   *
   * Its old payload set `escalates`, `repair` and `strength`. All three are
   * retired. The detector would have gone on compiling and returning false for
   * everybody, the Wellbeing & Boundaries Check would have stopped appearing,
   * and the page would have coached someone to soften their messages instead.
   * Nothing else in the suite would have noticed.
   *
   * Strain is `state`, escalation is how many of the twelve scenarios drew a
   * heat_escalation answer, and lingering aftermath is how the two scenarios
   * about afterwards were answered.
   */
  const highDistressAnswers = scenarioAnswers('heat_escalation', {
    status: ['Married or engaged'],
    state: ['Harder than it has been'],
    when: ['Before I send a message I might regret'],
  }, Object.fromEntries(
    PATTERN_QUIZ_QUESTIONS.filter((q) => q.aftermath).map((q) => [
      q.id,
      'protective_withdrawal',
    ]),
  ))

  const distress = assessDistress(highDistressAnswers)
  assert.equal(distress.highDistress, true)
  assert.ok(distress.reasons.length >= 3)

  assert.equal(resolveSafetyTier(distress, 'unset'), 'wellbeing_check')
  assert.equal(resolveSafetyTier(distress, 'safe'), 'standard')
  assert.equal(resolveSafetyTier(distress, 'concern'), 'safety_first')

  /* Strain alone is not enough, and neither is escalation alone: the check
   * needs something to have gone unresolved as well. */
  const strainOnly = scenarioAnswers('quiet_appeasement', {
    status: ['Married or engaged'],
    state: ['Harder than it has been'],
  }, Object.fromEntries(
    PATTERN_QUIZ_QUESTIONS.filter((q) => q.aftermath).map((q) => [q.id, 'urgent_pursuit']),
  ))
  assert.equal(
    assessDistress(strainOnly).highDistress,
    false,
    'a hard patch with nothing left hanging is not a safety signal',
  )

  const calmAnswers = scenarioAnswers('urgent_pursuit', {
    status: ['Dating someone'],
    state: ['Good, most of the time'],
  })
  const calmDistress = assessDistress(calmAnswers)
  assert.equal(calmDistress.highDistress, false)
  assert.equal(resolveSafetyTier(calmDistress, 'unset'), 'standard')
  assert.equal(resolveSafetyTier(calmDistress, 'concern'), 'safety_first')
})

test('coachingStyleFromAnswers maps all 4 Q12 guide options accurately', () => {
  assert.equal(
    coachingStyleFromAnswers({ guide: ['Short questions that make me think'] }),
    'questions',
  )
  assert.equal(
    coachingStyleFromAnswers({ guide: ['Clear steps to follow'] }),
    'steps',
  )
  assert.equal(
    coachingStyleFromAnswers({ guide: ['A conversation, where I explain the situation'] }),
    'conversation',
  )
  assert.equal(
    coachingStyleFromAnswers({ guide: ['Practical suggestions I can use straight away'] }),
    'practical',
  )
  assert.equal(coachingStyleFromAnswers({}), 'questions')

  assert.equal(Object.keys(COACHING_STYLE_META).length, 4)
  assert.ok(REFINEMENT_ANGLES.length >= 4)
  assert.equal(EVENTS.reflectionStarted, 'reflection_started')
  assert.equal(EVENTS.reflectionCompleted, 'reflection_completed')
  assert.equal(EVENTS.safetyResourcesOpened, 'safety_resources_opened')
})

test('the safety answer never leaves the component it is asked in', () => {
  // The safety check is the one question on this site whose answer would be
  // special category data if it were kept: "are you worried about your safety".
  // quiz-safety-panel.tsx states it is never written anywhere, and the
  // mid-quiz language draft states it is excluded. Both were comments with
  // nothing enforcing them, and the draft is one spread away from carrying it.
  const client = readFileSync(join('src', 'app', 'your-pattern', 'quiz-client.tsx'), 'utf8')

  // The draft literal is what gets serialised into sessionStorage.
  const draft = client.slice(
    client.indexOf('const draft: QuizLanguageDraft = {'),
    client.indexOf('window.sessionStorage.setItem(QUIZ_DRAFT_STORAGE_KEY'),
  )
  assert.ok(draft.length > 0, 'the draft literal must be findable')
  assert.ok(
    !/safety/i.test(draft),
    `the language draft carries the safety answer: ${draft}`,
  )

  // And it reaches no store and no vendor from anywhere else.
  for (const file of [
    join('src', 'components', 'quiz-safety-panel.tsx'),
    join('src', 'lib', 'quiz-engine.ts'),
  ]) {
    const src = readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\/\/[^\n]*/g, '')
    for (const sink of ['sessionStorage', 'localStorage', 'document.cookie', 'fetch(']) {
      assert.ok(!src.includes(sink), `${file} reaches ${sink}; the safety answer must stay in memory`)
    }
  }
})
