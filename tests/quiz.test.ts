import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  ALL_QUESTIONS,
  PATHS,
  QUESTIONS,
  QUIZ,
  QUIZ_VERSION,
  SOLO_PATHS,
  SOLO_QUESTIONS,
  SOLO_STATUSES,
  TOTAL_QUESTIONS,
  CONTEXT_QUESTION_COUNT,
  RECURRENCE_GOALS,
  CHANNEL_SIGNALS,
  SCENARIO_IDS,
  questionsFor,
  resultPath,
  type QuizAnswers,
} from '../src/lib/quiz'
import { PATTERN_QUIZ_QUESTIONS } from '../src/lib/pattern-quiz'

/**
 * The quiz is a funnel, not the research instrument, so these do NOT freeze
 * wording. They assert the things that would be expensive to get wrong: that
 * it never asks about faith, that everyone reaches a result, that the options
 * stay short enough to work on a phone, and that answers and the study stay
 * apart.
 */

test('seventeen questions, four or five options each', () => {
  /*
   * Seventeen from 22 Dec 2026, the Stage 2 instrument merge: five context
   * questions and the twelve behavioural scenarios. It was twelve
   * self-reported ones before.
   *
   * The number is asserted rather than derived, as it was before, so that
   * growing the funnel stays a decision somebody makes here rather than a side
   * effect of appending to an array. Seventeen is long, and that is the cost
   * of asking behaviour instead of asking people to describe themselves; it
   * should not grow again without someone choosing to.
   */
  assert.equal(TOTAL_QUESTIONS, 17)
  assert.equal(CONTEXT_QUESTION_COUNT, 5)
  assert.equal(SCENARIO_IDS.length, 12)

  /* One list for everyone now. The solo path used to be eight questions
   * because it replaced the lot; it is the same seventeen, three of them
   * reworded. */
  assert.equal(questionsFor({ [QUESTIONS[0].id]: [SOLO_STATUSES[0]] }).length, 17)

  for (const q of QUIZ) {
    assert.ok(
      q.options.length >= 4 && q.options.length <= 5,
      `${q.id} has ${q.options.length} options; a ten-option list is survey grammar and makes a funnel feel long`,
    )
  }
})

test('question ids are unique', () => {
  const ids = QUESTIONS.map((q) => q.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('the quiz never asks about faith or religion', () => {
  // Special category data under Article 9. It needs explicit consent and it
  // raises the bar on the whole record, which is why the survey treats its own
  // faith question the way it does. A public landing page, reached before
  // anyone has read anything, is the worst place to ask. If this ever fails,
  // the answer is to delete the question, not to relax the test.
  const banned = /faith|religio|belief|spiritual|church|god/i
  for (const q of QUIZ) {
    assert.ok(!banned.test(q.text), `${q.id} asks about faith`)
    assert.ok(!banned.test(q.help ?? ''), `${q.id} help text mentions faith`)
    for (const o of q.options) {
      assert.ok(!banned.test(o), `${q.id} has a faith option: ${o}`)
    }
  }
})

test('every combination of answers reaches a result', () => {
  // A blank result screen at the end of the quiz is a broken promise, so the
  // fallback matters more than the branching. Exhaustive over every
  // single-select answer, plus the empty case.
  assert.ok(resultPath({}) in PATHS, 'no answers must still produce a path')

  for (const q of QUIZ) {
    for (const option of q.options) {
      const answers: QuizAnswers = { [q.id]: [option] }
      assert.ok(resultPath(answers) in PATHS, `${q.id}=${option} produced nothing`)
    }
  }
})

test('the stated signals reach the path they promise', () => {
  /*
   * The rules a reader of the result would expect to hold. If the branching is
   * reordered, this says which promise broke.
   *
   * Rewritten for Stage 2: `challenge` and `reaction` are retired, so
   * recurrence now comes from `goal` and the pattern from the twelve
   * scenarios. The two overrides are checked in BOTH wordings, because three
   * context questions are reworded on the solo path and comparing only the
   * partnered string is exactly the bug this file found on 22 Dec 2026.
   */
  for (const goal of RECURRENCE_GOALS) {
    assert.equal(resultPath({ goal: [goal] }), 'playbook', `${goal} must reach the Playbook`)
  }

  assert.equal(
    resultPath({ when: ['Before I send a message I might regret'] }),
    'beforeYouSend',
  )
  for (const timing of CHANNEL_SIGNALS.timing) {
    assert.equal(resultPath({ timing: [timing] }), 'beforeYouSend', `${timing} is the channel signal`)
  }

  /* The pattern routes only when neither override fires. */
  assert.equal(resultPath(answersForPattern('heat_escalation')), 'interrupt')
  assert.equal(resultPath(answersForPattern('quick_defence')), 'interrupt')
  assert.equal(resultPath(answersForPattern('urgent_pursuit')), 'interrupt')
  assert.equal(resultPath(answersForPattern('protective_withdrawal')), 'twoTruths')
  assert.equal(resultPath(answersForPattern('quiet_appeasement')), 'twoTruths')
})

/** Answer all twelve scenarios the same way, so one pattern wins outright. */
function answersForPattern(pattern: string): QuizAnswers {
  const answers: Record<string, string[]> = {}
  for (const q of PATTERN_QUIZ_QUESTIONS) {
    const option = q.options.find((o) => o.pattern === pattern)
    assert.ok(option, `${q.id} has no ${pattern} option`)
    answers[q.id] = [option.label]
  }
  return answers
}

test('every branch references an option that actually exists', () => {
  /*
   * The branching matches on option TEXT, so a reworded option silently stops
   * matching and the path quietly dies. Same failure mode as the feature
   * tagging in the private repository, and the same guard.
   *
   * Rewritten on 22 Dec 2026, because the old version stopped reading the
   * code it was guarding. It scraped `has(id, 'text')` calls out of
   * `resultPath`; Stage 2 moved those strings into RECURRENCE_GOALS and
   * CHANNEL_SIGNALS so that both wordings could be matched, and the scrape
   * found nothing. It said so rather than passing on an empty set, which is
   * the only reason the gap was visible at all.
   *
   * It now checks the constants directly, against the options of BOTH
   * wordings, which is a stronger check than the one it replaces: the old
   * sweep only ever knew the partnered path existed.
   */
  const everyWording = new Set<string>()
  for (const status of [...SOLO_STATUSES, 'Dating someone']) {
    for (const q of questionsFor({ [QUESTIONS[0].id]: [status] })) {
      for (const option of q.options) everyWording.add(option)
    }
  }

  const compared = [
    ...RECURRENCE_GOALS,
    ...Object.values(CHANNEL_SIGNALS).flat(),
  ]
  assert.ok(compared.length > 0, 'found no comparisons; the guard is not reading the code')
  for (const text of compared) {
    assert.ok(
      everyWording.has(text),
      `resultPath matches on "${text}", which is not an option on either path`,
    )
  }

  /* And nothing may go back to comparing a literal inside resultPath, which is
   * how the partnered-only bug got in. */
  const body = readFileSync('src/lib/quiz.ts', 'utf8')
  const fn = body
    .slice(body.indexOf('export function resultPath'))
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
  const literals = [...fn.matchAll(/has\(\s*'[^']+'\s*,\s*'([^'\n]+)'\s*\)/g)].map(
    (m) => m[1],
  )
  assert.deepEqual(
    literals,
    [],
    'resultPath compares a literal again; put it in RECURRENCE_GOALS or CHANNEL_SIGNALS so both wordings match',
  )
})

test('result copy uses the product terms exactly as defined', () => {
  const allowed = [
    'Reaction Interrupt',
    'Before You Send',
    'Challenge Me',
    'Two Truths',
    'Outcome Feedback',
    'Relationship Playbook',
  ]
  for (const p of Object.values(PATHS)) {
    assert.ok(allowed.includes(p.name), `"${p.name}" is not a product term`)
  }
})

test('the version string cannot be mistaken for a question id', () => {
  // Survey ids are q1 to q38. 'q1' as a quiz version would be unreadable in a
  // database row and was caught by the hardcoded-identifier guard.
  assert.ok(!/^q\d+$/.test(QUIZ_VERSION), `${QUIZ_VERSION} looks like a question id`)
})

test('no analytics or third-party script on the quiz route', () => {
  // The survey found data security and privacy were respondents' first and
  // second objections. A pixel on the page where we ask how someone argues
  // would be the cheapest possible way to prove them right.
  const banned =
    /googletagmanager|google-analytics|gtag\(|facebook\.net|fbq\(|connect\.facebook|hotjar|segment\.com|posthog|plausible|mixpanel/i
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
    )
  for (const file of walk('src/app/your-pattern')) {
    assert.ok(!banned.test(readFileSync(file, 'utf8')), `third-party script in ${file}`)
  }
})

test('the quiz stores no email beside the answers, and logs nothing typed', () => {
  const actions = readFileSync('src/app/your-pattern/actions.ts', 'utf8')
  const code = actions.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
  assert.ok(!/console\./.test(code), 'the quiz must never write to the console')
  assert.ok(!/\bemail\b/i.test(code), 'no email column belongs beside quiz answers')
  // RLS is on with zero policies, so a chained .select() fails with 42501.
  assert.ok(!/\.insert\([^)]*\)[\s.]*\.select\(/.test(code))
  assert.ok(!/\.update\([^)]*\)[\s.]*\.select\(/.test(code))
})

test('the migration locks the quiz table the same way as the research tables', () => {
  const sql = readFileSync('supabase/migrations/0002_quiz.sql', 'utf8')
  assert.ok(/enable row level security/i.test(sql))
  assert.ok(/revoke all on .*quiz_responses from anon, authenticated/i.test(sql))
  // RLS on with zero policies denies every role. One policy would open it.
  assert.ok(!/create policy/i.test(sql), 'the quiz table must have no policies')
  for (const schema of ['public', 'staging']) {
    assert.ok(sql.includes(`'${schema}'`), `${schema} is missing from the migration`)
  }
})

test('the published notice describes the quiz as its own activity', () => {
  // The notice covered the study only. Storing quiz answers under it would be
  // processing beyond the purpose a respondent was told about.
  const notice = readFileSync('src/app/privacy/page.tsx', 'utf8')
  assert.ok(notice.includes('Your pattern'), 'the notice does not name the quiz')
  assert.ok(notice.includes('6(1)(a)'), 'the quiz section states no lawful basis')
  assert.ok(
    /your-pattern/.test(notice),
    'the notice does not say which page the quiz section is about',
  )
})

test('the claim token is returned only on completion, and only when a row exists', () => {
  // The token is a handle on a row. Handing one out when the write failed
  // would send someone to a sign-up screen promising answers that were never
  // saved, which is a worse outcome than a quiet link.
  const actions = readFileSync('src/app/your-pattern/actions.ts', 'utf8')
  const code = actions.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')

  // saveProgress must never return one: it is called on every step, and a
  // token before the quiz is finished is a token for an incomplete row.
  const progress = code.slice(code.indexOf('export async function saveProgress'), code.indexOf('export async function complete'))
  assert.ok(!/claimToken/.test(progress), 'progress saves must not hand out a token')

  const complete = code.slice(code.indexOf('export async function complete'))
  // Returned on the success path, withheld on the failure path.
  assert.ok(/return \{ ok: true, path, claimToken \}/.test(complete))
  assert.ok(/return \{ ok: true, path \}/.test(complete), 'no token when the write failed')
})

test('the token is generated, never read back from the row', () => {
  // Reading it back means chaining .select() onto a write, and with RLS on and
  // zero policies PostgREST answers 42501. This is the rule that has already
  // cost a day once.
  const code = readFileSync('src/app/your-pattern/actions.ts', 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
  assert.ok(/crypto\.randomUUID\(\)/.test(code))
  assert.ok(!/\.insert\([^)]*\)[\s.]*\.select\(/.test(code))
  assert.ok(!/\.update\([^)]*\)[\s.]*\.select\(/.test(code))
})

test('the result link carries the token to the app, and survives its absence', () => {
  const client = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  // Updated 11 Dec 2026. This used to assert the literal
  // 'https://app.koos-ayo.com/signin' in the source. The origin now comes from
  // APP_SIGNIN in lib/nav, which is what the no-hardcode rule asks for, so the
  // test checks the same three things against the constant instead. The
  // literal is still asserted, once, where it is actually defined.
  assert.match(client, /\$\{APP_SIGNIN\}\?quiz=/, 'the token rides on APP_SIGNIN')
  // Encoded, not interpolated raw: it is a value in a query string.
  assert.ok(client.includes('encodeURIComponent(claimToken)'))
  // And a plain link when there is no token, rather than `?quiz=null`.
  assert.match(client, /:\s*APP_SIGNIN\b/, 'no token means the bare sign-in link')
  assert.equal(
    readFileSync('src/lib/nav.ts', 'utf8').match(/https:\/\/app\.koos-ayo\.com\/signin/g)
      ?.length,
    1,
    'the app origin is defined exactly once, in lib/nav',
  )
})

/* ------------------------------ the solo path ----------------------------- */

test('the solo path is the same length, reworded, not a different quiz', () => {
  /*
   * Inverted on 22 Dec 2026, and the inversion is the point of Stage 2.
   *
   * The solo path used to be eight questions where the partnered one was
   * twelve, because it replaced the instrument wholesale: two sets of
   * self-report questions, two scoring branches, two things to keep in step.
   * Now everybody answers the same seventeen and only the WORDING differs,
   * on three context questions and three scenarios. A single person is still
   * never asked about a partner, which the test below this one enforces.
   */
  const solo = questionsFor({ [QUESTIONS[0].id]: [SOLO_STATUSES[0]] })
  const partnered = questionsFor({ [QUESTIONS[0].id]: ['Dating someone'] })

  assert.equal(solo.length, partnered.length, 'one instrument, two wordings')
  assert.equal(solo.length, TOTAL_QUESTIONS)
  assert.deepEqual(
    solo.map((q) => q.id),
    partnered.map((q) => q.id),
    'the same questions in the same order, so a stored row means one thing',
  )

  /* Something must actually be reworded, or the solo variant is decoration. */
  const reworded = solo.filter((q, i) => q.text !== partnered[i].text)
  assert.ok(reworded.length >= 3, `only ${reworded.length} questions reworded`)
})

test('both branching answers are real options on the first question', () => {
  // The branch matches on option TEXT. If an option is reworded and
  // SOLO_STATUSES is not, the branch silently stops firing and everyone gets
  // the partnered path again, with nothing failing.
  const options = QUESTIONS[0].options as readonly string[]
  for (const status of SOLO_STATUSES) {
    assert.ok(options.includes(status), `"${status}" is no longer an option`)
  }
})

test('nobody single is asked about a partner they do not have', () => {
  // The bug this path exists to fix: the main path says "We talk more openly"
  // and "How does it feel at the moment?" to someone who answered that they
  // are single.
  const solo = questionsFor({ [QUESTIONS[0].id]: [SOLO_STATUSES[0]] })
  for (const q of solo.slice(1)) {
    for (const text of [q.text, q.help ?? '', ...q.options]) {
      assert.ok(
        !/\b(we|our|your partner|my partner)\b/i.test(text),
        `the solo path says "${text}", which assumes a partner`,
      )
    }
  }
})

test('the solo path is written in the past tense, and ends looking forward', () => {
  const solo = questionsFor({ [QUESTIONS[0].id]: [SOLO_STATUSES[1]] })
  const last = solo[solo.length - 1]
  assert.ok(
    (last.options as readonly string[]).includes(
      'Prepare myself for a healthier future relationship',
    ),
    'the solo path must end where the Product Owner question 9 ended',
  )
})

test('every solo answer reaches a result', () => {
  const base = { [QUESTIONS[0].id]: [SOLO_STATUSES[0]] }
  assert.ok(resultPath(base) in PATHS, 'a solo visitor who skipped everything got nothing')
  for (const q of SOLO_QUESTIONS) {
    for (const option of q.options) {
      assert.ok(
        resultPath({ ...base, [q.id]: [option] }) in PATHS,
        `${q.id}=${option} produced nothing`,
      )
    }
  }
})

test('a pattern across more than one person reaches the Relationship Playbook', () => {
  /*
   * The most useful thing a solo visitor can be told, and the reason the
   * question is asked at all.
   *
   * It used to be `soloPattern`, a question of its own. Under Stage 2 the
   * signal is the solo wording of `goal`, and this test is what proved the
   * route was broken: `resultPath` compared the partnered string only, so the
   * Playbook was unreachable for anybody single.
   */
  const soloGoal = questionsFor({ [QUESTIONS[0].id]: [SOLO_STATUSES[0]] }).find(
    (q) => q.id === 'goal',
  )
  assert.ok(soloGoal, 'the solo path still asks goal')

  const recurrence = (soloGoal.options as readonly string[]).find((o) =>
    (RECURRENCE_GOALS as readonly string[]).includes(o),
  )
  assert.ok(recurrence, 'the solo goal has no recurrence option, so the Playbook is unreachable')

  assert.equal(
    resultPath({ [QUESTIONS[0].id]: [SOLO_STATUSES[0]], goal: [recurrence] }),
    'playbook',
  )
})

test('solo and partnered answers are never merged under one id', () => {
  // "What was hardest" about a relationship that ended is not the same
  // measurement as "what is hardest" about one that is happening. Sharing an
  // id would quietly average two different questions together.
  const main = new Set(QUESTIONS.map((q) => q.id))
  for (const q of SOLO_QUESTIONS) {
    assert.ok(!main.has(q.id as never), `${q.id} collides with the main path`)
  }
})

test('the result copy covers every path on both routes', () => {
  // A missing entry would render undefined on the screen.
  for (const id of Object.keys(PATHS)) {
    assert.ok(SOLO_PATHS[id as keyof typeof SOLO_PATHS], `no solo copy for ${id}`)
  }
  for (const copy of Object.values(SOLO_PATHS)) {
    assert.ok(copy.headline.length > 0 && copy.body.length > 0)
    assert.ok(
      !/\byour partner\b/i.test(copy.body),
      'solo result copy must not mention a partner',
    )
  }
})

/* --------------------------- the result card ------------------------------ */

test('every path says what it does and what you get', () => {
  // The card used to hold two words. A feature name someone has never heard
  // is not a reason to create an account.
  for (const p of Object.values(PATHS)) {
    assert.ok(p.does.length > 20, `${p.id} does not say what it does`)
    assert.ok(p.gives.length >= 3, `${p.id} gives fewer than three things`)
    for (const line of p.gives) {
      assert.ok(line.length > 10 && line.length < 70, `"${line}" is the wrong length for a bullet`)
    }
  }
})

test('the benefits are concrete, not the usual promises', () => {
  // "Understand your patterns" sounds like every other app. The test cannot
  // judge writing, but it can refuse the words that signal the generic
  // version, which is most of the battle.
  const banned = /\b(unlock|empower|journey|transform your|revolutionis|seamless|holistic|synergy)\b/i
  for (const p of Object.values(PATHS)) {
    for (const line of [p.does, ...p.gives]) {
      assert.ok(!banned.test(line), `"${line}" is marketing filler`)
    }
  }
})

test('the starting point does not pulse', () => {
  // Anything looping for more than five seconds needs a way to stop it
  // (WCAG 2.2.2), it reads as an advertisement on a page about something
  // personal, and attention demanded continuously stops being attention. One
  // movement, then left alone.
  const client = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  const code = client.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
  assert.ok(!/animate-pulse|animate-ping|animate-bounce/.test(code), 'no looping animation')
  assert.ok(!/infinite/.test(code))
  // And the one movement it does make must stop for anyone who asked it to.
  assert.ok(/motion-reduce:transition-none/.test(code), 'reduced motion is not honoured')
})

test('the tinted panel uses a pair the contrast guard proves', () => {
  // ink and accent on accent-soft are both in scripts/contrast.py, so the
  // card cannot quietly fall below AA when a token moves.
  const guard = readFileSync('scripts/contrast.py', 'utf8')
  assert.ok(guard.includes('"ink",         "accent-soft"'))
  assert.ok(guard.includes('"accent",      "accent-soft"'))
})

/* -------------------------------------------------------------------------
 * The returning-account CTA, 11 Dec 2026.
 *
 * Someone who already has an account and comes to the quiz from the app was
 * being told to create a second one. The site cannot detect their session,
 * because the app is a different origin, so the app says so in the link.
 * ---------------------------------------------------------------------- */

test('the result offers a way in for someone who already has an account', () => {
  const code = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  assert.match(code, /APP_LOGIN_PROMPT/, 'the second door must be on the result')
  assert.match(code, /APP_LOGIN_CTA/)
  assert.match(
    code,
    /Connect this to your account/,
    'the primary CTA must change for someone the app sent',
  )
})

test('the app hint is read from one place, never spelled out', () => {
  const code = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  // The same no-hardcode rule as question ids and table names: the app
  // repository sets this parameter, so both sides must read one definition.
  assert.ok(
    !/['"`]from['"`]\s*\)/.test(code),
    'read the parameter name from APP_HINT_PARAM, do not write it out',
  )
  assert.match(code, /APP_HINT_PARAM/)
  assert.match(code, /APP_HINT_VALUE/)
})

test('the quiz never writes the app origin out by hand', () => {
  const code = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  const inCode = code.replace(/\/\*[\s\S]*?\*\//g, '')
  assert.ok(
    !/https:\/\/app\.koos-ayo\.com/.test(inCode),
    'use APP_SIGNIN from lib/nav so the app origin lives in one place',
  )
})

test('the hint can only soften the ask, never add one', () => {
  const code = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  // fromApp starts false, so a reader with no hint sees what they saw before.
  assert.match(code, /useState\(false\)/)
  assert.match(
    code,
    /fromApp\s*\n?\s*\?\s*'Connect this to your account'/,
    'the hint being present is what changes the label, not its absence',
  )
})
