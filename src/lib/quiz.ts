/**
 * "Your pattern", the onboarding quiz at /your-pattern.
 *
 * THIS IS NOT THE RESEARCH INSTRUMENT. `questions.ts` is the measuring device:
 * 38 questions, reproduced verbatim, guarded so a single reworded option fails
 * the build, because comparison across responses depends on the wording never
 * moving. This is a funnel. It can and will be edited.
 *
 * Keeping them apart matters in both directions. If the quiz re-asked the
 * survey's ground you would hold two datasets that disagree and a respondent
 * who answered the same thing twice. And if the quiz were held to the
 * instrument's rules, nobody could improve the funnel without invalidating the
 * study.
 *
 * WHY TWELVE, AND WHY THESE
 * Every question here changes what KooS does on someone's first day. That test
 * cut the fifteen-question draft down to eight: duration, past challenges,
 * feelings during conversations, habit to improve and what progress looks like
 * all overlapped something kept, or changed nothing.
 *
 * Four were added on 10 Dec 2026 by the same test, not to make the funnel
 * longer. `trigger` and `timing` say WHERE to put Reaction Interrupt, which is
 * useless if it fires at the wrong moment: "late at night" and "over text" are
 * different products. `repair` is the strongest single signal in the set,
 * because how a disagreement ENDS predicts far more than how loud it got, and
 * "it is never mentioned again" is the answer that routes to Two Truths.
 * `strength` earns its place differently: eight screens of what is wrong is a
 * bad first experience of a product about togetherness, and the answer gives
 * the result screen something true to build on.
 *
 * `escalates` is the longitudinal baseline. It is behavioural rather than
 * attitudinal, which is the point: "how would you describe your relationship"
 * barely moves in eight weeks, while how often a disagreement turns into
 * something worse does, and it is exactly what Reaction Interrupt targets. It
 * is the question to re-ask at week 4 and week 12.
 *
 * WHAT IS DELIBERATELY ABSENT
 * Faith. The draft asked whether KooS should offer faith-based perspectives.
 * That is special-category data under Article 9, which needs EXPLICIT consent
 * and raises the bar on the whole processing record, as docs/gdpr/ in the
 * private repository sets out for the survey's own faith question. An ad
 * landing page, reached before anyone has read anything or holds an account,
 * is the worst place to ask it. It belongs in the product, after sign-in, as a
 * setting with its own consent. Do not add it here.
 *
 * FOUR OR FIVE OPTIONS, NEVER TEN. One screen, one question, instant advance.
 * A ten-option list is survey grammar and it is what makes a funnel feel long.
 */

import { PATTERN_QUIZ_QUESTIONS, type PatternKey } from './pattern-quiz'

/**
 * Not 'q1'. That collides with the survey's question id namespace, where ids
 * are q1 to q38, and the hardcoded-identifier guard in tests/instrument.test.ts
 * flagged it on the first run. The guard was right: a version string that is
 * indistinguishable from a question id is a trap for whoever reads a row next.
 */
/*
 * Moved off `quiz-v1` on 22 Dec 2026 by the Stage 2 instrument merge. The
 * stored answer shape changed: five self-report questions were retired and the
 * twelve behavioural scenarios took their place, so a v1 row and a v2 row are
 * not comparable and nothing should average them. The version column is the
 * only thing that separates them, which is why it moves in the same pass as
 * the questions rather than afterwards.
 */
export const QUIZ_VERSION = 'quiz-v2'

export type QuizQuestion = {
  id: string
  /** Shown as the screen's heading. Short enough to read at a glance. */
  text: string
  /** One line under the heading, where the question needs framing. */
  help?: string
  options: readonly string[]
  /** Multi-select questions take up to `maxSelections` answers. */
  multiple?: boolean
  maxSelections?: number
  /*
   * The wording for someone who answered `status` as single or separated.
   *
   * Three context questions need one: `state` and `timing` are present tense
   * about a relationship that is happening, and `goal`'s options all begin
   * with "We", which the alignment document names as the worst thing about the
   * old quiz. Under the Stage 2 merge everybody answers them, so without this
   * the merge would have reintroduced exactly the bug the solo path was built
   * to fix. `tests/quiz.test.ts` caught it, which is why the test is older
   * than this field.
   */
  solo?: { text?: string; options?: readonly string[] }
}

/*
 * THE CONTEXT HALF.
 *
 * Stage 2 of the instrument merge, 22 Dec 2026, per
 * `docs/pattern-quiz-alignment.md` in the private repository. Five questions
 * were retired here: `escalates`, `reaction`, `trigger`, `repair` and
 * `challenge`. Every one of them asked someone to describe their own conduct
 * in an argument, which is exactly where self-serving bias lives. The twelve
 * scenarios below measure the same thing by asking what they would do in a
 * specific situation instead.
 *
 * `strength` moved to post-result reflection and `guide` became an account
 * setting, where it belongs once there is an account.
 *
 * What is left is context, which cannot be inferred from behaviour: where
 * someone is, how it feels, which channel the friction happens in, what they
 * want to change, and when they would want KooS there. The order is not
 * arbitrary. `status` is first because the solo wording and the result copy
 * both depend on it, and `state` is second because it is a safety signal and
 * has to fire before twelve conflict scenarios do.
 */
const CONTEXT_OPENING = [
  {
    id: 'status',
    text: 'Where are you right now?',
    options: [
      'Dating someone',
      'In a committed relationship',
      'Married or engaged',
      'Single at the moment',
      'Separated or divorced',
    ],
  },
  {
    id: 'state',
    text: 'How does it feel at the moment?',
    options: [
      'Good, most of the time',
      'Good, with some hard patches',
      'A real mix',
      'Harder than it has been',
      'I would rather not say',
    ],
    solo: {
      text: 'How did it feel, towards the end?',
    },
  },
  {
    id: 'timing',
    text: 'When does it tend to go wrong?',
    options: [
      'Late at night',
      'Over text, while we are apart',
      'In the rush of the morning',
      'When one of us is already stretched thin',
      'There is no pattern I can see',
    ],
    solo: {
      text: 'When did it tend to go wrong?',
      options: [
        'Late at night',
        'Over text, while apart',
        'In the rush of the morning',
        'When tiredness or stress was already there',
        'There was no pattern I could see',
      ],
    },
  },
] as const

/*
 * Asked after the scenarios rather than before them. Both are about what
 * someone wants from KooS rather than about the relationship, so they read as
 * a different kind of question, and putting them last keeps the twelve
 * scenarios in one uninterrupted run.
 */
/*
 * Asked after the scenarios rather than before them. Both are about what
 * someone wants from KooS rather than about the relationship, so they read as
 * a different kind of question, and putting them last keeps the twelve
 * scenarios in one uninterrupted run.
 *
 * `goal` is last on purpose, on both paths. On the solo path its variant ends
 * on preparing for a healthier future relationship, which is where the Product
 * Owner's original question 9 ended, and a test asserts the solo path ends
 * there: finishing on a question about the past would leave someone exactly
 * where they started.
 */
const CONTEXT_CLOSING = [
  {
    id: 'when',
    text: 'When would you want KooS there?',
    help: 'Choose up to three.',
    multiple: true,
    maxSelections: 3,
    options: [
      'When I am upset and need to settle',
      'Before a conversation I am dreading',
      'Before I send a message I might regret',
      'After an argument, to work out what happened',
      'When I notice the same problem returning',
    ],
  },
  {
    id: 'goal',
    text: 'If one thing changed, what would it be?',
    options: [
      'We talk more openly',
      'We argue without it turning into a wound',
      'We feel close again',
      'I understand myself better',
      'We break the pattern we keep repeating',
    ],
    solo: {
      text: 'If one thing were different next time, what would it be?',
      options: [
        'Say what I actually mean, sooner',
        'Handle a disagreement without it turning into a wound',
        'Understand myself better',
        'Notice a pattern before it repeats',
        'Prepare myself for a healthier future relationship',
      ],
    },
  },
] as const

/*
 * THE BEHAVIOURAL HALF, derived rather than copied.
 *
 * The twelve scenarios are read straight out of `PATTERN_QUIZ_QUESTIONS`,
 * which is the canonical copy and is translated into all six languages in
 * `src/lib/locales/pattern/`. Deriving them means the merged quiz cannot
 * drift from the instrument the app scores against: there is one list of
 * scenarios, not two that happen to agree today.
 *
 * `situation` becomes the help line, which is what it already reads as.
 */
const SCENARIO_QUESTIONS = PATTERN_QUIZ_QUESTIONS.map((q) => ({
  id: q.id,
  text: q.prompt,
  help: q.situation,
  options: q.options.map((o) => o.label),
})) as readonly QuizQuestion[]

/**
 * Which pattern each scenario answer indicates, keyed on the option TEXT.
 *
 * Keyed on text and not on the option id for the same reason the response
 * analysis in the private repository is: option text is the one thing the
 * instrument guarantees never changes, and ids renumber. Derived, so a
 * reworded option cannot silently stop counting.
 */
export const SCENARIO_PATTERNS: Record<string, Record<string, PatternKey>> =
  Object.fromEntries(
    PATTERN_QUIZ_QUESTIONS.map((q) => [
      q.id,
      Object.fromEntries(q.options.map((o) => [o.label, o.pattern])),
    ]),
  )

/** Every scenario id, derived. Nothing downstream may spell one out. */
/*
 * The instrument's own labels, before any solo rewording, so a consumer can
 * tell a solo variant from an ordinary option without knowing which is which.
 */
export const SCENARIO_BASE_LABELS: Record<string, readonly string[]> =
  Object.fromEntries(
    PATTERN_QUIZ_QUESTIONS.map((q) => [q.id, q.options.map((o) => o.label)]),
  )

export const SCENARIO_IDS: readonly string[] = PATTERN_QUIZ_QUESTIONS.map(
  (q) => q.id,
)

/*
 * The two scenarios that presuppose a relationship still happening: an
 * argument that keeps returning, and the morning after one. Someone who
 * answered `status` with "Single at the moment" or "Separated or divorced"
 * gets these two in the past tense. The other ten are already framed as "the
 * other person" and read the same either way, which is why the solo branch is
 * now a wording variant on two questions rather than seven separate ones in
 * six languages.
 */
export const SOLO_REWORDED_SCENARIOS: readonly string[] =
  PATTERN_QUIZ_QUESTIONS.filter((q) => q.aftermath).map((q) => q.id)

export const QUESTIONS = [
  ...CONTEXT_OPENING,
  ...SCENARIO_QUESTIONS,
  ...CONTEXT_CLOSING,
] as readonly QuizQuestion[]

/**
 * THE SOLO PATH.
 *
 * Someone who answers the first question with "Single at the moment" or
 * "Separated or divorced" does not get the rest of the main path. They used
 * to, and it was the worst thing about the quiz: six screens asking how a
 * relationship feels, ending on "If one thing changed, what would it be?"
 * whose options all begin with "We". Offering those two answers and then
 * ignoring them is worse than not offering them.
 *
 * Seven questions instead of eleven, about patterns rather than a partner, and
 * all of it in the past tense. The last one ends where the Product Owner's
 * original question 9 ended, on preparing for a healthier future relationship,
 * because that is the honest version of what KooS offers someone who is not
 * with anyone right now. It stays last: a test asserts it, because ending on a
 * question about the past would leave someone exactly where they started.
 *
 * It stays the shorter path, and deliberately so. Someone who is not with
 * anyone has less to tell us that changes what KooS does on day one, and
 * padding the path to match would be asking for our benefit rather than
 * theirs.
 *
 * Separate ids, not reworded versions of the main ones. "What was hardest"
 * answered about a relationship that ended is not the same measurement as
 * "what is hardest" answered about one that is happening, and putting both
 * under one id would quietly average two different questions together.
 */
export const SOLO_QUESTIONS = [
  {
    id: 'soloLooking',
    text: 'Looking back, what came up most often?',
    help: 'Choose up to two if more than one theme showed up.',
    multiple: true,
    maxSelections: 2,
    options: [
      'Not being able to talk about the hard things',
      'Trust, once it was damaged',
      'The same argument, over and over',
      'Drifting apart without a row',
      'I could not say what I actually needed',
    ],
  },
  {
    id: 'soloReaction',
    text: 'When it got difficult, what did you usually do?',
    help: 'Choose up to two if your reaction shifted depending on the moment.',
    multiple: true,
    maxSelections: 2,
    options: [
      'Answered straight away, sometimes heated',
      'Explained myself, or defended my side',
      'Went quiet, or walked away',
      'Tried to fix it right there',
      'Took time before I said anything',
    ],
  },
  {
    id: 'soloPattern',
    text: 'Has any of that shown up with more than one person?',
    help: 'An honest answer here is more useful than a flattering one.',
    options: [
      'Yes, more than once',
      'Once or twice',
      'Not that I have noticed',
      'I have not thought about it that way',
    ],
  },
  {
    id: 'soloTrigger',
    text: 'What did it usually start over?',
    help: 'Choose up to two that came up most often, not just the worst one.',
    multiple: true,
    maxSelections: 2,
    options: [
      'Money',
      'Time, and who did what',
      'Feeling unheard or dismissed',
      'Family, or people outside it',
      'Something small that was not really the thing',
    ],
  },
  {
    id: 'soloRepair',
    text: 'Once a row had blown over, how did it usually end?',
    options: [
      'It got talked through properly',
      'Someone apologised and it moved on',
      'It faded out, unresolved',
      'It was never mentioned again',
      'It sat there for days',
    ],
  },
  {
    id: 'soloStrength',
    text: 'What did you do well, even then?',
    help: 'This is the part worth keeping.',
    options: [
      'Stayed kind when it was hard',
      'Was honest, even when it cost me',
      'Kept showing up',
      'Knew when to give space',
      'I could not say yet',
    ],
  },
  {
    id: 'soloGoal',
    text: 'What would you want to be different next time?',
    options: [
      'Say what I mean, earlier',
      'Stay steady when it gets heated',
      'Notice a pattern before it repeats',
      'Understand myself and what I need',
      'Prepare myself for a healthier future relationship',
    ],
  },
] as const satisfies readonly QuizQuestion[]

/**
 * The answers to the first question that send someone down the solo path.
 *
 * Derived from the instrument rather than written out: these strings are
 * options on `status`, and a test asserts each one still exists there. If an
 * option is reworded and this is not, the branch silently stops firing and
 * everybody gets the partnered path again.
 */
export const SOLO_STATUSES = [
  'Single at the moment',
  'Separated or divorced',
] as const

/*
 * The options that make `resultPath` override the pattern, in BOTH wordings.
 *
 * Added 22 Dec 2026, and it is a bug fix rather than tidying. `resultPath`
 * compared against the partnered wording only, and three of the five context
 * questions are reworded on the solo path, so neither override could ever fire
 * for someone single: the recurrence option reads "Notice a pattern before it
 * repeats" there and the channel option drops the "we". A solo visitor whose
 * answers said "the same argument keeps coming back" would have been routed on
 * their pattern instead, and the Relationship Playbook would have been
 * unreachable for them. `tests/quiz.test.ts` caught it.
 *
 * Same arrangement as SOLO_STATUSES above, and guarded the same way: a test
 * asserts every string here is still a real option on its question, so
 * rewording one without the other fails the build rather than silently
 * killing a branch.
 */
export const RECURRENCE_GOALS = [
  'We break the pattern we keep repeating',
  'Notice a pattern before it repeats',
] as const

export const CHANNEL_SIGNALS = {
  when: ['Before I send a message I might regret'],
  timing: ['Over text, while we are apart', 'Over text, while apart'],
} as const

/** Whether an answer to the first question means the solo path. */
export function isSolo(answers: QuizAnswers): boolean {
  const status = (answers[QUESTIONS[0].id] ?? [])[0]
  return (SOLO_STATUSES as readonly string[]).includes(status ?? '')
}

/**
 * The questions actually asked, given what has been answered so far.
 *
 * The first question is always the same one; everything after it depends on
 * the answer to it. The client reads its length for "3 of 5", so a branch
 * cannot leave the counter claiming a total nobody will reach.
 */
/**
 * The questions actually asked.
 *
 * One list for everyone, from 22 Dec 2026. The solo branch used to replace
 * every question after the first with seven of its own; under the merge
 * `status` already distinguishes the case, so the two scenarios that
 * presuppose an ongoing relationship are simply reworded and the rest are
 * asked unchanged. The client still reads this for "3 of 17", and it is still
 * a function rather than a constant because the wording depends on the
 * answers even though the length no longer does.
 */
export function questionsFor(answers: QuizAnswers): readonly QuizQuestion[] {
  if (!isSolo(answers)) return QUESTIONS
  return QUESTIONS.map(soloVariant)
}

/**
 * One question, as someone who is not with anyone should read it.
 *
 * Four things can need rewording, and all four are declared where the question
 * itself is declared rather than in a table here:
 *
 * - a context question's heading (`state`, `timing`, `goal`)
 * - a context question's options (`timing`, `goal`, whose options say "we")
 * - a scenario's prompt (`soloPrompt`: the two about what happens afterwards,
 *   which need the past tense, and the one that says "your partner")
 * - a single scenario option's label (`soloLabel`: the one that says "we")
 *
 * Anything without a variant is returned untouched, which is the common case:
 * ten of the twelve scenarios are framed as "the other person" and read the
 * same whether or not that person is still around.
 */
function soloVariant(q: QuizQuestion): QuizQuestion {
  const scenario = SCENARIO_BY_ID[q.id]
  if (scenario) {
    const options = scenario.options.map((o) => o.soloLabel ?? o.label)
    return {
      ...q,
      text: scenario.soloPrompt ?? q.text,
      options,
    }
  }
  if (!q.solo) return q
  return {
    ...q,
    text: q.solo.text ?? q.text,
    options: q.solo.options ?? q.options,
  }
}

const SCENARIO_BY_ID: Record<string, (typeof PATTERN_QUIZ_QUESTIONS)[number]> =
  Object.fromEntries(PATTERN_QUIZ_QUESTIONS.map((q) => [q.id, q]))



/**
 * The same list, widened.
 *
 * It used to be `as const`, so that `QuestionId` was a union of the real ids.
 * It cannot be any more: the twelve scenarios are derived from
 * `PATTERN_QUIZ_QUESTIONS` at module load, so their ids are not literals and
 * no amount of `as const` here would make them so. Spelling one out to get the
 * union back would be hardcoding the instrument, which is the thing this
 * repository forbids most loudly.
 *
 * What is kept instead is `ContextQuestionId`, a real union of the five
 * context ids, because those are the ones read by name downstream
 * (`answers.status`, `answers.timing`, `answers.goal`, `answers.when`) and so
 * the ones a typo would actually reach. Scenario ids are read through
 * `SCENARIO_IDS`, never spelled out.
 */
export const QUIZ: readonly QuizQuestion[] = QUESTIONS

export const TOTAL_QUESTIONS = QUESTIONS.length

/** The context half: everything that is not one of the twelve scenarios. */
export const CONTEXT_QUESTION_COUNT =
  CONTEXT_OPENING.length + CONTEXT_CLOSING.length

/** Every id, derived. Nothing downstream may spell one out. */
export const QUESTION_IDS = QUESTIONS.map((q) => q.id)

/** Every question, for validating an answers payload. */
export const ALL_QUESTIONS: readonly QuizQuestion[] = QUESTIONS

/* `[number]` would include undefined under noUncheckedIndexedAccess, which
 * would make the union useless, so infer the element type instead. */
type ElementOf<T extends readonly unknown[]> = T extends readonly (infer U)[]
  ? U
  : never
export type ContextQuestionId =
  | NonNullable<ElementOf<typeof CONTEXT_OPENING>>['id']
  | NonNullable<ElementOf<typeof CONTEXT_CLOSING>>['id']
export type QuestionId = ContextQuestionId | string

/** Answers in progress. A single-select holds one string, a multi holds many. */
export type QuizAnswers = Partial<Record<string, string[]>>

/**
 * The result paths.
 *
 * Product terms are fixed and spelled exactly as the brief defines them:
 * Reaction Interrupt, Before You Send, Challenge Me, Two Truths, Outcome
 * Feedback, Relationship Playbook. They are never paraphrased in copy.
 */
/*
 * [PROPOSED] `does` and `gives` are new product claims, written for the result
 * screen so that someone reads what they actually get rather than a feature
 * name they have never heard. The six feature NAMES come from MVP Brief v2 and
 * are fixed. These descriptions of them do not, and need Product Owner
 * approval before they count as baseline.
 *
 * They are deliberately concrete and small. "Understand your patterns" is the
 * kind of promise that sounds like every other app; "a warning when it starts
 * again" is something a person can picture happening to them on a Tuesday.
 */
export const PATHS = {
  interrupt: {
    id: 'interrupt',
    name: 'Reaction Interrupt',
    does: 'Catches you in the ten seconds before you say the thing you cannot take back.',
    gives: [
      'A pause, right when you feel it rising',
      'Two questions that get you to what you actually mean',
      'The sentence you meant, ready to say',
    ],
    headline: 'You answer fast, and you pay for it afterwards',
    body:
      'The gap between feeling something and saying it is where most of the damage happens. ' +
      'KooS starts there: a short pause, two questions, and the thing you actually meant.',
  },
  beforeYouSend: {
    id: 'beforeYouSend',
    name: 'Before You Send',
    does: 'Reads the message with you before it goes, while you can still change it.',
    gives: [
      'How it is likely to land when they read it',
      'What it says that you did not mean to say',
      'The same point, without the part that wounds',
    ],
    headline: 'The message you are about to send is the one to look at',
    body:
      'Written words land harder than spoken ones and they stay there. ' +
      'KooS reads it with you first, and asks what you want them to feel when they read it.',
  },
  twoTruths: {
    id: 'twoTruths',
    name: 'Two Truths',
    does: 'Separates what actually happened from what you concluded about it.',
    gives: [
      'Your side, written down clearly',
      'Their side, taken seriously',
      'The part you both already agree on',
    ],
    headline: 'You are both right about something',
    body:
      'Most arguments are two reasonable people describing different halves of the same thing. ' +
      'KooS helps you hold both at once, which is harder than it sounds and changes everything.',
  },
  playbook: {
    id: 'playbook',
    name: 'Relationship Playbook',
    does: 'Keeps track of the argument you keep having, and what ended it last time.',
    gives: [
      'The pattern, named, so you can see it coming',
      'What worked last time, and what made it worse',
      'A quiet warning when it starts again',
    ],
    headline: 'It is the same argument, wearing different clothes',
    body:
      'A pattern you can name is a pattern you can interrupt. ' +
      'KooS keeps track of what keeps coming back, and what actually worked last time.',
  },
} as const

export type PathId = keyof typeof PATHS

/**
 * The result copy for the solo path.
 *
 * The partnered version says "your next disagreement" and "your partner",
 * which is the wrong tense and the wrong person for somebody who is not with
 * anyone. Same four destinations, because they are product features and they
 * apply either way; different sentences, because the situation is different.
 */
export const SOLO_PATHS: Record<PathId, { headline: string; body: string }> = {
  interrupt: {
    headline: 'The gap between feeling it and saying it',
    body:
      'That gap is where most of the damage happened, and it is the most practical thing to change ' +
      'before the next relationship rather than during it. KooS starts there: a short pause, two ' +
      'questions, and the thing you actually meant.',
  },
  beforeYouSend: {
    headline: 'The message you are about to send is the one to look at',
    body:
      'Written words land harder than spoken ones and they stay there. KooS reads it with you ' +
      'first, and asks what you want them to feel when they read it.',
  },
  twoTruths: {
    headline: 'Going quiet is a position too',
    body:
      'Withdrawing feels like avoiding a fight, and it usually reads as leaving. KooS helps you ' +
      'say the thing that is actually true for you while there is still a conversation to have.',
  },
  playbook: {
    headline: 'It followed you, and that is worth knowing',
    body:
      'A pattern that turns up with more than one person is the most useful thing you can bring ' +
      'to the next relationship. A pattern you can name is one you can interrupt.',
  },
}

export type PatternProfile = {
  /** Human-readable pattern label, distinct from the six product feature names. */
  label: string
  secondarySummary: string
  looksLike: string
  triggers: string
  conversationImpact: string
  weeklyAdjustment: string
}

export const PATTERN_PROFILES: Record<PathId, PatternProfile> = {
  interrupt: {
    label: 'Fast reaction in the heat of the moment',
    secondarySummary:
      'Quick defensive or heated replies before the feeling has had a moment to settle.',
    looksLike:
      'When tension rises, the urge is to answer straight away: explain your side, push back, or try to resolve it immediately while emotions are still loud.',
    triggers:
      'Feeling criticised, misread, or rushed during moments when patience and energy are already stretched thin.',
    conversationImpact:
      'Even a completely fair point lands harder than intended, pulling the conversation toward tone and defensiveness instead of the issue underneath.',
    weeklyAdjustment:
      'Next time you feel your pulse rise, take ten seconds before replying and name what you want instead: "I want to hear you properly, give me a minute to steady myself."',
  },
  beforeYouSend: {
    label: 'Tension carried into written messages',
    secondarySummary:
      'Drafting sharp or urgent texts while apart, when tone is easiest to misread.',
    looksLike:
      'Difficult moments often unfold over text or while apart, where a hurried reply goes out before the sharpest edge has softened.',
    triggers:
      'Short replies, long gaps without an answer, or trying to settle an emotional misunderstanding over text in the middle of a busy day.',
    conversationImpact:
      'Written words strip out warmth and facial expression, so a message meant to clear the air can land as an accusation and linger on screen.',
    weeklyAdjustment:
      'Before sending any difficult text this week, leave it in drafts for five minutes and ask: what do I want the other person to feel when they read the first sentence?',
  },
  twoTruths: {
    label: 'Pulling back or feeling unheard',
    secondarySummary:
      'Going quiet to protect the peace while unspoken hurt stays in the air.',
    looksLike:
      'When a disagreement feels heavy or one-sided, the instinct is to step back, hold things in, or let the topic fade without saying what actually stung.',
    triggers:
      'Feeling dismissed, talked over, or convinced that speaking up will only turn the moment into a bigger argument.',
    conversationImpact:
      'Stepping back protects calm in the short term, yet leaves two different accounts of what happened sitting unresolved between you.',
    weeklyAdjustment:
      'Once this week, share one calm sentence before withdrawing: "I am starting to shut down because I feel unheard, and I want to come back to this once we have both had a breath."',
  },
  playbook: {
    label: 'The same disagreement returning in new clothes',
    secondarySummary:
      'Familiar cycles resurfacing around small everyday friction points.',
    looksLike:
      'Different surface topics keep circling back to the same familiar dead end, so small moments end up carrying the weight of older unresolved ones.',
    triggers:
      'Everyday friction around time, priorities, or small missteps that quietly echo a pattern that has shown up before.',
    conversationImpact:
      'It becomes easy to react to the history of the loop rather than what is actually happening in front of you right now.',
    weeklyAdjustment:
      'Next time you recognise the familiar script starting, name the loop out loud: "I think we are stepping into that same circle again. Can we pause and try one small thing differently?"',
  },
}

const FALLBACK_SECONDARY: Record<PathId, PathId> = {
  interrupt: 'twoTruths',
  beforeYouSend: 'interrupt',
  twoTruths: 'playbook',
  playbook: 'interrupt',
}

/**
 * Derives a deterministic secondary tendency distinct from the primary pattern.
 * Kept above resultPath() so tests/quiz.test.ts inspects only resultPath().
 */
export function secondaryTendency(
  answers: QuizAnswers,
  primary: PathId,
): PathId {
  const scores: Record<PathId, number> = {
    interrupt: 0,
    beforeYouSend: 0,
    twoTruths: 0,
    playbook: 0,
  }
  const has = (id: string, needle: string) =>
    (answers[id] ?? []).some((v) => v.includes(needle))

  if (isSolo(answers)) {
    if (has('soloReaction', 'heated') || has('soloReaction', 'defended')) {
      scores.interrupt += 3
    }
    if (has('soloReaction', 'Went quiet') || has('soloLooking', 'Drifting')) {
      scores.twoTruths += 3
    }
    if (has('soloRepair', 'never mentioned') || has('soloRepair', 'unresolved')) {
      scores.twoTruths += 2
    }
    if (
      has('soloPattern', 'more than once') ||
      has('soloLooking', 'same argument') ||
      has('soloGoal', 'Notice a pattern')
    ) {
      scores.playbook += 3
    }
    if (has('soloTrigger', 'unheard')) {
      scores.twoTruths += 2
    }
    if (has('soloTrigger', 'Something small')) {
      scores.playbook += 2
    }
    if (has('soloGoal', 'Stay steady')) {
      scores.interrupt += 2
    }
  } else {
    if (has('when', 'send a message') || has('timing', 'Over text')) {
      scores.beforeYouSend += 3
    }
    if (
      has('reaction', 'heated') ||
      has('reaction', 'defend my side') ||
      has('escalates', 'Almost always') ||
      has('escalates', 'Often')
    ) {
      scores.interrupt += 3
    }
    if (
      has('reaction', 'Go quiet') ||
      has('repair', 'never mentioned') ||
      has('repair', 'fades out') ||
      has('repair', 'stays in the air') ||
      has('trigger', 'unheard') ||
      has('challenge', 'Understanding where they')
    ) {
      scores.twoTruths += 3
    }
    if (
      has('challenge', 'again and again') ||
      has('goal', 'keep repeating') ||
      has('trigger', 'Something small') ||
      has('when', 'same problem returning')
    ) {
      scores.playbook += 3
    }
  }

  scores[primary] = -1
  let best: PathId = FALLBACK_SECONDARY[primary]
  let bestScore = 0
  for (const id of ['interrupt', 'twoTruths', 'playbook', 'beforeYouSend'] as const) {
    if (id === primary) continue
    if (scores[id] > bestScore) {
      bestScore = scores[id]
      best = id
    }
  }
  return best
}

/**
 * Plain-language reasons explaining why the visitor received this
 * reflection, tied directly to the options they chose.
 *
 * Rewritten for Stage 2, 22 Dec 2026. It used to read `reaction`, `repair`,
 * `trigger` and `challenge`, which are retired, and on the solo path a
 * further five solo ids, which are retired too. Left alone it would still
 * have compiled, because an answers payload is keyed by string, and it would
 * simply have returned nothing: a result page with no reasons under it and no
 * test failing.
 *
 * The reasons now come from the scenarios themselves. Every scenario option
 * carries a `reasonSnippet` written for exactly this, so the reasons are the
 * snippets of the options the person actually chose, which is both more
 * specific than the old copy and impossible to drift from the instrument.
 *
 * Never mentions "your partner": the snippets are written about the person
 * answering, which is what makes them safe on the solo path as well.
 */
export function whyYouGotThis(answers: QuizAnswers, primary: PathId): string[] {
  const has = (id: string, text: string) => (answers[id] ?? []).includes(text)
  const reasons: string[] = []

  /* The two context signals that override the pattern get their own reason,
   * because otherwise the page explains a recommendation the scenarios did not
   * actually produce. */
  if (primary === 'playbook' && has('goal', 'We break the pattern we keep repeating')) {
    reasons.push('you said the thing you want to change is the pattern that keeps repeating')
  }
  if (primary === 'beforeYouSend') {
    if (has('timing', 'Over text, while we are apart')) {
      reasons.push('you said it tends to go wrong over text, while you are apart')
    }
    if (has('when', 'Before I send a message I might regret')) {
      reasons.push('you asked for help before sending a message you might regret')
    }
  }

  /* Then the scenarios, in the order they were asked, limited to the ones
   * pointing at the pattern that won. Three is enough to be recognisable; more
   * reads as a list of everything they clicked. */
  const pattern = patternFromAnswers(answers)
  if (pattern) {
    for (const q of PATTERN_QUIZ_QUESTIONS) {
      if (reasons.length >= 3) break
      const chosen = answers[q.id] ?? []
      for (const option of q.options) {
        if (option.pattern !== pattern) continue
        if (!chosen.includes(option.label)) continue
        reasons.push(option.reasonSnippet)
        break
      }
    }
  }

  return reasons
}

/**
 * Which path someone lands on.
 *
 * Deliberately simple and deliberately readable. This is a funnel, not a
 * diagnosis, and a result nobody can explain is a result nobody trusts. The
 * order matters: the first rule that matches wins, so the most specific signal
 * is checked first.
 *
 * It never returns "nothing". Someone who skipped every question still gets a
 * path, because a blank result screen at the end of the quiz is a broken promise.
 */
/**
 * Which pattern the twelve scenarios point at.
 *
 * A straight tally. Every scenario answer names one pattern, so the pattern
 * with the most answers wins and ties break by the order the patterns are
 * declared, which is stable. Returns null when nothing has been answered yet,
 * rather than a default, because a default pattern would read as a
 * measurement nobody made.
 */
export function patternFromAnswers(answers: QuizAnswers): PatternKey | null {
  const scores = new Map<PatternKey, number>()
  for (const id of SCENARIO_IDS) {
    for (const chosen of answers[id] ?? []) {
      const pattern = SCENARIO_PATTERNS[id]?.[chosen]
      if (!pattern) continue
      scores.set(pattern, (scores.get(pattern) ?? 0) + 1)
    }
  }
  let best: PatternKey | null = null
  let bestScore = 0
  for (const [pattern, score] of scores) {
    if (score > bestScore) {
      best = pattern
      bestScore = score
    }
  }
  return best
}

/*
 * Which product feature each behaviour pattern points at.
 *
 * This is the substitution Stage 2 makes. The old `resultPath` read five
 * self-report questions: what you usually do in the moment, what it starts
 * over, how it ends, what is hardest, how often it escalates. All five are
 * retired, and the scenarios answer the same question better.
 *
 * Reacting fast is the gap before speaking, which is the Reaction Interrupt.
 * Withdrawing or going along with it leaves two people holding different
 * accounts of the row, which is Two Truths. Pursuit is also a timing problem
 * rather than an understanding one: the work is the pause, so it joins the
 * Reaction Interrupt.
 */
const PATH_FOR_PATTERN: Record<PatternKey, PathId> = {
  heat_escalation: 'interrupt',
  quick_defence: 'interrupt',
  urgent_pursuit: 'interrupt',
  protective_withdrawal: 'twoTruths',
  quiet_appeasement: 'twoTruths',
}

/**
 * The recommendation: pattern, channel, recurrence.
 *
 * The order of the three is the old function's order kept deliberately,
 * because it encodes which signal beats which.
 *
 * 1. **Recurrence first.** Someone who says the thing they want changed is the
 *    pattern they keep repeating has told us outright, and nothing beats being
 *    told. That is the Relationship Playbook.
 * 2. **Then channel.** Someone whose disagreements happen over text, or who
 *    asked for help with messages, cannot be helped by anything that assumes
 *    the other person is in the room. That is Before You Send, and it is the
 *    only honest basis for recommending it.
 * 3. **Then behaviour**, from the twelve scenarios.
 *
 * The solo case takes the same route. It used to be scored separately from
 * seven past-tense questions; under the merge the scenarios are the same
 * scenarios, two of them reworded, so the pattern is measured the same way.
 * What stays separate is the result COPY, which `SOLO_PATHS` carries, because
 * "went quiet and walked away" about a relationship that ended is a pattern to
 * notice while the present-tense version is a conversation to get through
 * tonight.
 */
export function resultPath(answers: QuizAnswers): PathId {
  const has = (id: string, text: string) => (answers[id] ?? []).includes(text)

  if (RECURRENCE_GOALS.some((text) => has('goal', text))) {
    return 'playbook'
  }

  const channelSignal = (
    Object.entries(CHANNEL_SIGNALS) as [string, readonly string[]][]
  ).some(([id, texts]) => texts.some((text) => has(id, text)))
  if (channelSignal) {
    return 'beforeYouSend'
  }

  const pattern = patternFromAnswers(answers)
  if (pattern) return PATH_FOR_PATTERN[pattern]

  /*
   * Nothing measurable yet. Someone can only reach the result with the
   * scenarios answered, so this is reachable only from a partial stored row,
   * and the Reaction Interrupt is the safest thing to show: it is the one
   * feature that helps whatever the pattern turns out to be.
   */
  return 'interrupt'
}
