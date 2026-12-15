import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { EVENTS } from '../src/lib/events'
import {
  QUESTIONS,
  SOLO_QUESTIONS,
  SOLO_STATUSES,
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

test('partnered Q10 strength uses individual-agency framing with 5 options', () => {
  const q10 = QUESTIONS.find((q) => q.id === 'strength')!
  assert.ok(q10, 'strength question missing')
  assert.equal(q10.options.length, 5)
  assert.ok(!/between you/i.test(q10.text), 'Q10 must not assume relationship health')
  assert.ok(!/there is always something/i.test(q10.help ?? ''), 'Q10 must not invalidate strain')
  for (const option of q10.options) {
    assert.ok(!/^We\b/.test(option), `Q10 option starts with "We": ${option}`)
  }
  assert.ok(q10.options.includes('Not sure right now'))
})

test('selective choose-up-to-2 multi-select is configured on reaction and trigger questions', () => {
  const expectedTwo = ['reaction', 'trigger']
  for (const id of expectedTwo) {
    const q = QUESTIONS.find((item) => item.id === id)
    assert.ok(q && 'multiple' in q && q.multiple === true, `${id} should be multi-select`)
    assert.equal(q && 'maxSelections' in q ? q.maxSelections : undefined, 2)
  }

  const expectedSoloTwo = ['soloLooking', 'soloReaction', 'soloTrigger']
  for (const id of expectedSoloTwo) {
    const q = SOLO_QUESTIONS.find((item) => item.id === id)
    assert.ok(q && 'multiple' in q && q.multiple === true, `${id} should be multi-select`)
    assert.equal(q && 'maxSelections' in q ? q.maxSelections : undefined, 2)
  }
})

test('buildPatternMirror synthesizes co-occurring reactions and triggers without losing either pick', () => {
  const answers: QuizAnswers = {
    status: ['In a committed relationship'],
    reaction: ['Explain myself, or defend my side', 'Go quiet, or walk away'],
    trigger: ['Feeling unheard or dismissed', 'Time, chores, who does what'],
    timing: ['Over text, while we are apart'],
    repair: ['It stays in the air for days'],
    strength: ['I am willing to look at my own part'],
  }

  const primary = resultPath(answers)
  const mirror = buildPatternMirror(answers, primary, 'default')
  assert.equal(mirror.track, 'partnered')
  assert.ok(mirror.summary.includes('defend your side'))
  assert.ok(mirror.summary.includes('go quiet'))
  assert.ok(mirror.summary.includes('feeling unheard or dismissed'))
  assert.ok(mirror.summary.includes('over text while you are apart'))
  assert.ok(mirror.coOccurringNote, 'expected co-occurring explanation when 2 picks selected')
  assert.ok(mirror.confidenceNote.includes('not a diagnosis'))
  assert.ok(mirror.confidenceNote.includes('not therapy'))
  assert.equal(mirror.strengthTitle, 'You are willing to look at your own part')

  const reasons = whyYouGotThis(answers, primary)
  assert.ok(
    reasons.some(
      (r) =>
        r.includes('Explain myself, or defend my side') &&
        r.includes('Go quiet, or walk away'),
    ),
    'whyYouGotThis should list both co-occurring reactions',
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
  const highDistressAnswers: QuizAnswers = {
    status: ['Married or engaged'],
    state: ['Harder than it has been'],
    escalates: ['Almost always'],
    repair: ['It stays in the air for days'],
    strength: ['Not sure right now'],
    when: ['Before I send a message I might regret'],
  }

  const distress = assessDistress(highDistressAnswers)
  assert.equal(distress.highDistress, true)
  assert.ok(distress.reasons.length >= 3)

  assert.equal(resolveSafetyTier(distress, 'unset'), 'wellbeing_check')
  assert.equal(resolveSafetyTier(distress, 'safe'), 'standard')
  assert.equal(resolveSafetyTier(distress, 'concern'), 'safety_first')

  const calmAnswers: QuizAnswers = {
    status: ['Dating someone'],
    state: ['Good, most of the time'],
    escalates: ['Rarely'],
    repair: ['We talk it through properly'],
    strength: ['I care deeply about making things right'],
  }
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
