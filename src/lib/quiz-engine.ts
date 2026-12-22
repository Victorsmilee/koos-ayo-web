import { PATTERN_QUIZ_QUESTIONS } from './pattern-quiz'
import {
  PATTERN_PROFILES,
  SCENARIO_IDS,
  SCENARIO_PATTERNS,
  isSolo,
  patternFromAnswers,
  type PathId,
  type QuizAnswers,
} from './quiz'

/**
 * Shared deterministic Pattern Interpretation, Safety-Aware Routing, and
 * Guided Reflection Engine for /your-pattern.
 *
 * PRIVACY AND VOICE CONTRACT
 * - 100% deterministic in TypeScript: zero third-party network calls, zero AI
 *   hallucinations, zero stored free text.
 * - Solo track outputs NEVER mention "your partner" or assume the visitor is
 *   currently dating or ready to date.
 * - Never labels or diagnoses; always frames findings as tentative,
 *   answer-grounded starting points for reflection.
 */

export type ReflectionTrack = 'partnered' | 'solo'
export type CoachingStyleId = 'questions' | 'steps' | 'conversation' | 'practical'
export type SafetyCheckChoice = 'unset' | 'safe' | 'concern'
export type SafetyTier = 'standard' | 'wellbeing_check' | 'safety_first'
export type RefinementAngleId =
  | 'default'
  | 'quiet_distance'
  | 'fast_escalation'
  | 'timing_overwhelm'
  | 'repeating_loop'

export const COACHING_STYLE_META: Record<
  CoachingStyleId,
  { label: string; shortLabel: string; description: string }
> = {
  questions: {
    label: 'Short questions that make me think',
    shortLabel: 'Short questions',
    description: 'Three calm prompts to help you untangle what happened before acting.',
  },
  steps: {
    label: 'Clear steps to follow',
    shortLabel: 'Clear steps',
    description: 'A simple three-step sequence you can check off at your own pace.',
  },
  conversation: {
    label: 'A conversation, where I explain the situation',
    shortLabel: 'Guided back-and-forth',
    description: 'A short three-turn reflection that stays strictly inside this browser tab.',
  },
  practical: {
    label: 'Practical suggestions I can use straight away',
    shortLabel: 'Practical ideas',
    description: 'Low-pressure phrasing and concrete small options with clear reasoning.',
  },
}

export const REFINEMENT_ANGLES: readonly {
  id: RefinementAngleId
  label: string
  partneredNote: string
  soloNote: string
}[] = [
  {
    id: 'default',
    label: 'Keep original reflection',
    partneredNote: '',
    soloNote: '',
  },
  {
    id: 'quiet_distance',
    label: 'More about pulling back or going quiet',
    partneredNote:
      'Viewed through that lens, the core strain is less about raising your voice and more about stepping back to protect the peace while unspoken hurt stays in the room.',
    soloNote:
      'Viewed through that lens, the core pattern from past moments was stepping back to keep the peace while what actually mattered stayed unsaid.',
  },
  {
    id: 'fast_escalation',
    label: 'More about how quickly things heat up',
    partneredNote:
      'Viewed through that lens, the main pressure point is the first ten seconds: once a reply goes out hot or defensive, the original topic disappears behind tone.',
    soloNote:
      'Viewed through that lens, the main pressure point in past disagreements was how quickly reactions rose before there was room to say what actually mattered.',
  },
  {
    id: 'timing_overwhelm',
    label: 'More about exhaustion, timing, or messaging',
    partneredNote:
      'Viewed through that lens, the friction is often less about who is right and more about trying to settle something heavy while tired, rushed, or apart over text.',
    soloNote:
      'Viewed through that lens, difficult moments were often magnified by stress, timing, or trying to sort through heavy feelings without enough breathing room.',
  },
  {
    id: 'repeating_loop',
    label: 'More about the same cycle returning',
    partneredNote:
      'Viewed through that lens, small disagreements carry the weight of older unresolved moments, pulling both people straight back into a familiar script.',
    soloNote:
      'Viewed through that lens, similar dynamics resurfaced across moments because the underlying pattern was hard to name while you were inside it.',
  },
]

const PARTNERED_REACTION_PHRASES: Record<string, string> = {
  'Answer straight away, sometimes heated': 'answer straight away while feelings are still hot',
  'Explain myself, or defend my side': 'explain or defend your side quickly',
  'Go quiet, or walk away': 'go quiet or step away from the tension',
  'Try to fix it right there': 'try to fix the issue immediately before emotions settle',
  'Take time before I say anything': 'hold back and take time before speaking',
}

const SOLO_REACTION_PHRASES: Record<string, string> = {
  'Answered straight away, sometimes heated': 'answered straight away while feelings were still hot',
  'Explained myself, or defended my side': 'explained or defended your side quickly',
  'Went quiet, or walked away': 'went quiet or stepped away from the tension',
  'Tried to fix it right there': 'tried to fix the issue straight away before emotions settled',
  'Took time before I said anything': 'took time before saying what you felt',
}

const TRIGGER_PHRASES: Record<string, string> = {
  Money: 'money or financial pressure',
  'Time, chores, who does what': 'time, workload, or everyday fairness',
  'Time, and who did what': 'time and everyday fairness',
  'Feeling unheard or dismissed': 'feeling unheard or dismissed',
  'Family, or people outside the two of you': 'family or outside pressures',
  'Family, or people outside it': 'family or outside pressures',
  'Something small that was not really the thing': 'a small spark carrying something bigger underneath',
}

const TIMING_PHRASES: Record<string, string> = {
  'Late at night': 'late at night when energy is low',
  'Over text, while we are apart': 'over text while you are apart',
  'In the rush of the morning': 'in the rush of the morning',
  'When one of us is already stretched thin': 'when someone is already stretched thin',
  'There is no pattern I can see': 'at unpredictable moments',
}

const PARTNERED_REPAIR_PHRASES: Record<string, string> = {
  'We talk it through properly': 'you usually find a way to talk it through afterwards',
  'One of us apologises and we move on': 'an apology usually closes the moment without always unpacking the pattern',
  'It fades out without being resolved': 'it tends to fade out without being fully resolved',
  'It is never mentioned again': 'it often gets left unspoken afterwards',
  'It stays in the air for days': 'the tension often stays in the air for days afterwards',
}

const SOLO_REPAIR_PHRASES: Record<string, string> = {
  'It got talked through properly': 'it usually got talked through once things cooled down',
  'Someone apologised and it moved on': 'an apology usually moved things on without always changing the loop',
  'It faded out, unresolved': 'it tended to fade out without real resolution',
  'It was never mentioned again': 'it was often never mentioned again afterwards',
  'It sat there for days': 'the tension often sat in the air for days afterwards',
}

const PARTNERED_STRENGTH_REFLECTIONS: Record<string, { title: string; body: string }> = {
  'I care deeply about making things right': {
    title: 'You care about repair',
    body: 'That care is a real anchor. The work is not about caring more; it is about letting that care come through before frustration or defensiveness takes the wheel.',
  },
  'I am willing to look at my own part': {
    title: 'You are willing to look at your own part',
    body: 'Self-honesty without self-blame is rare and practical. It gives you something concrete you can shift on your own, without waiting for anyone else to change first.',
  },
  'I can usually steady myself once I have space': {
    title: 'You already know how to steady yourself with space',
    body: 'Knowing that breathing room works for you is a genuine advantage. The small shift is asking for that pause a little earlier, before words harden.',
  },
  'I try to be honest about what I feel': {
    title: 'You value being honest about what you feel',
    body: 'Honesty matters most when it stays grounded and clear. Building around that honesty means expressing what is true for you without feeling pressured to shrink or attack.',
  },
  'Not sure right now': {
    title: 'It is completely okay to feel unsure right now',
    body: 'When disagreements have been heavy or draining, your steadier habits are the first thing to feel invisible. You do not need to force a positive spin before taking one calm next step.',
  },
}

const SOLO_STRENGTH_REFLECTIONS: Record<string, { title: string; body: string }> = {
  'Stayed kind when it was hard': {
    title: 'You held onto kindness under pressure',
    body: 'Staying kind when tension rises is worth keeping. Pairing that kindness with clear personal boundaries protects both your calm and your voice.',
  },
  'Was honest, even when it cost me': {
    title: 'You stayed honest, even when it was uncomfortable',
    body: 'Being willing to speak plainly is a solid foundation. Carrying that forward means trusting your clarity early, before unspoken resentment accumulates.',
  },
  'Kept showing up': {
    title: 'You kept showing up when things mattered',
    body: 'Consistency and effort say a lot about what you value. Noticing where effort is reciprocated helps that strength work for you rather than exhaust you.',
  },
  'Knew when to give space': {
    title: 'You knew when space was needed',
    body: 'Knowing when to step back helps keep tension from spiralling. Pairing space with a clear return or boundary keeps distance from turning into silence.',
  },
  'I could not say yet': {
    title: 'You do not have to name a strength right away',
    body: 'Looking back after a difficult chapter can feel foggy. Taking time to notice what happened clearly is already a grounded place to begin.',
  },
}

/*
 * Stage 2, 22 Dec 2026: `guide` became an account setting, so this no longer
 * has a quiz answer to read for most people. It still reads one when it is
 * there, because a stored `quiz-v1` row has it and that row should not
 * suddenly render differently, and otherwise falls back to `questions`, which
 * was already the default for anyone who skipped it.
 *
 * The fallback is deliberate rather than incidental: short questions that make
 * you think is the least presumptuous of the four, and presuming a coaching
 * style nobody asked for is worse than presuming the gentlest one.
 */
export function coachingStyleFromAnswers(answers: QuizAnswers): CoachingStyleId {
  const chosen = (answers.guide ?? [])[0]
  if (chosen === 'Clear steps to follow') return 'steps'
  if (chosen === 'A conversation, where I explain the situation') return 'conversation'
  if (chosen === 'Practical suggestions I can use straight away') return 'practical'
  return 'questions'
}

export type DistressAssessment = {
  highDistress: boolean
  reasons: string[]
}

/**
 * Deterministic high-distress detector.
 *
 * Flags moments where frequent escalation, unresolved aftermath, and strain
 * coincide so the results page opens a Wellbeing & Boundaries Check rather
 * than immediately coaching the user to soften their messages.
 */
export function assessDistress(answers: QuizAnswers): DistressAssessment {
  const reasons: string[] = []
  const has = (id: string, text: string) => (answers[id] ?? []).includes(text)

  /*
   * Rederived for Stage 2, 22 Dec 2026, and this is the part of the merge
   * worth being careful about.
   *
   * It used to read `escalates`, `repair` and `strength`, plus five solo ids.
   * All of them are retired. Left alone, this function would still have
   * compiled, still have returned `highDistress: false` for everyone, and
   * nothing would have failed: the Wellbeing & Boundaries Check would simply
   * have stopped appearing, and the page would have gone straight to coaching
   * someone to soften their messages. That is the worst silent failure in this
   * merge, which is why it is rederived rather than deleted.
   *
   * The three signals now come from where they honestly live:
   *
   * - **Strain** is still `state`, which survives the merge untouched.
   * - **Escalation** is the count of `heat_escalation` answers across the
   *   twelve scenarios. The threshold is a third of them, four, chosen as the
   *   point at which it is a tendency rather than one bad situation.
   * - **Lingering aftermath** is how the two scenarios about what happens
   *   afterwards were answered. Withdrawing or smoothing over on the morning
   *   after a disagreement, or when the same argument returns, is what
   *   "unresolved" looks like when you ask behaviour instead of self-report.
   *
   * The conjunction is deliberately LOOSER than the one it replaces. The old
   * version needed three things at once and could reach the third through a
   * `strength` answer that no longer exists; keeping "all three" would have
   * made the check fire less often than before. For a detector whose failure
   * mode is not showing someone resources, erring towards showing them is the
   * correct direction, so strain OR escalation, with lingering aftermath, is
   * enough.
   *
   * The solo branch is gone because the solo path now answers the same twelve
   * scenarios, two of them reworded. `state` is asked of everyone, so one
   * route serves both.
   */
  const harderState = has('state', 'Harder than it has been')

  let escalationAnswers = 0
  for (const id of SCENARIO_IDS) {
    for (const chosen of answers[id] ?? []) {
      if (SCENARIO_PATTERNS[id]?.[chosen] === 'heat_escalation') escalationAnswers += 1
    }
  }
  const highEscalation = escalationAnswers >= 4

  const afterwardsPatterns = new Set<string>()
  for (const id of AFTERMATH_SCENARIOS) {
    for (const chosen of answers[id] ?? []) {
      const pattern = SCENARIO_PATTERNS[id]?.[chosen]
      if (pattern) afterwardsPatterns.add(pattern)
    }
  }
  const lingeringAftermath =
    afterwardsPatterns.has('protective_withdrawal') ||
    afterwardsPatterns.has('quiet_appeasement')

  if ((harderState || highEscalation) && lingeringAftermath) {
    if (harderState) reasons.push('Things feel harder than they have been right now.')
    if (highEscalation) {
      reasons.push('Disagreements frequently escalate beyond where they started.')
    }
    reasons.push('Tension tends to linger or go unresolved afterwards.')
    return { highDistress: true, reasons }
  }

  return { highDistress: false, reasons }
}

/*
 * The two scenarios about what happens AFTER a disagreement rather than during
 * one: the same argument returning, and the morning after. They are the only
 * honest place to read "unresolved" from once `repair` is retired.
 */
const AFTERMATH_SCENARIOS: readonly string[] = PATTERN_QUIZ_QUESTIONS.filter(
  (q) => q.aftermath,
).map((q) => q.id)

export function resolveSafetyTier(
  distress: DistressAssessment,
  safetyChoice: SafetyCheckChoice,
): SafetyTier {
  if (safetyChoice === 'concern') return 'safety_first'
  if (distress.highDistress && safetyChoice !== 'safe') return 'wellbeing_check'
  return 'standard'
}

function joinNatural(items: string[]): string {
  if (items.length === 0) return ''
  if (items.length === 1) return items[0]
  return `${items[0]} and ${items[1]}`
}

export type PatternMirror = {
  track: ReflectionTrack
  headline: string
  summary: string
  coOccurringNote: string | null
  refinementNote: string | null
  confidenceNote: string
  strengthTitle: string
  strengthBody: string
}

export function buildPatternMirror(
  answers: QuizAnswers,
  primary: PathId,
  refinement: RefinementAngleId = 'default',
): PatternMirror {
  const solo = isSolo(answers)
  const track: ReflectionTrack = solo ? 'solo' : 'partnered'
  const profile = PATTERN_PROFILES[primary]
  const angle = REFINEMENT_ANGLES.find((a) => a.id === refinement)

  /*
   * Stage 2, 22 Dec 2026. `reaction`, `trigger` and `repair` are retired, and
   * so are their three solo counterparts, so the prose below has nothing to
   * read from them any more. Rather than let every summary fall through to
   * "the pattern that shows up most often is X", which is true but says
   * nothing a person could recognise, the phrases now come from the scenarios'
   * own `reasonSnippet`.
   *
   * They fit the prose unchanged because they were written as gerunds
   * ("stepping back when you feel talked over"), which is the same shape the
   * old reaction phrases had. That is not luck: they were written to be read
   * back to someone.
   *
   * `trigger` has no scenario equivalent and is simply gone. What a
   * disagreement starts over is not something the twelve scenarios measure,
   * and inventing it from a pattern would be putting words in someone's mouth.
   * `timing` survives the merge untouched and still carries the channel.
   */
  const pattern = patternFromAnswers(answers)
  const snippetsFor = (ids: readonly string[]): string[] => {
    const out: string[] = []
    for (const q of PATTERN_QUIZ_QUESTIONS) {
      if (!ids.includes(q.id)) continue
      for (const option of q.options) {
        if (pattern && option.pattern !== pattern) continue
        if (!(answers[q.id] ?? []).includes(option.label)) continue
        out.push(option.reasonSnippet)
        break
      }
    }
    return out
  }

  const rawTiming = solo ? [] : answers.timing ?? []

  /* Two is enough to be recognisable; more reads as a list of everything they
   * tapped, which is what the old multi-select version used to do. */
  const reactionPhrases = snippetsFor(
    SCENARIO_IDS.filter((id) => !AFTERMATH_SCENARIOS.includes(id)),
  ).slice(0, 2)
  const triggerPhrases: string[] = []
  const timingPhrase = rawTiming[0] ? TIMING_PHRASES[rawTiming[0]] : undefined
  const repairPhrase = snippetsFor(AFTERMATH_SCENARIOS)[0]

  let summary: string
  if (solo) {
    const firstSentence =
      reactionPhrases.length > 0 && triggerPhrases.length > 0
        ? `Looking back, you tended to ${joinNatural(reactionPhrases)}, especially around ${joinNatural(triggerPhrases)}.`
        : reactionPhrases.length > 0
          ? `Looking back, when things grew tense you tended to ${joinNatural(reactionPhrases)}.`
          : triggerPhrases.length > 0
            ? `Looking back, difficult moments most often centred around ${joinNatural(triggerPhrases)}.`
            : `Based on your answers, the pattern that stands out most is ${profile.label.toLowerCase()}.`
    const secondSentence = repairPhrase
      ? ` Afterwards, ${repairPhrase}.`
      : ''
    summary = `${firstSentence}${secondSentence}`
  } else {
    const triggerClause =
      triggerPhrases.length > 0 ? `, especially around ${joinNatural(triggerPhrases)}` : ''
    const timingClause = timingPhrase ? ` and ${timingPhrase}` : ''
    const firstSentence =
      reactionPhrases.length > 0
        ? `In tense moments, you tend to ${joinNatural(reactionPhrases)}${triggerClause}${timingClause}.`
        : triggerPhrases.length > 0
          ? `Tension most often starts around ${joinNatural(triggerPhrases)}${timingClause}.`
          : `Based on what you tapped, the pattern that shows up most often is ${profile.label.toLowerCase()}.`
    const secondSentence = repairPhrase ? ` Afterwards, ${repairPhrase}.` : ''
    summary = `${firstSentence}${secondSentence}`
  }

  /*
   * The note used to fire when someone multi-selected more than one reaction
   * or trigger. Neither question exists now, and neither do multi-selects in
   * the behavioural half: a scenario takes one answer.
   *
   * The honest equivalent is a blended result, which is a real thing the
   * scenarios can show and the old questions could not: the top two patterns
   * being close means the twelve answers genuinely did not settle on one, as
   * opposed to someone having ticked two boxes.
   */
  let coOccurringNote: string | null = null
  const tally = new Map<string, number>()
  for (const id of SCENARIO_IDS) {
    for (const chosen of answers[id] ?? []) {
      const p = SCENARIO_PATTERNS[id]?.[chosen]
      if (p) tally.set(p, (tally.get(p) ?? 0) + 1)
    }
  }
  const ranked = [...tally.values()].sort((a, b) => b - a)
  const blended =
    ranked.length > 1 && (ranked[0] ?? 0) - (ranked[1] ?? 0) <= 1
  if (blended) {
    coOccurringNote =
      'Your answers point at more than one tendency about equally, so this reflection holds them side by side instead of forcing a single rigid label.'
  }

  /* `strength` and `soloStrength` moved to post-result reflection in Stage 2,
   * so from `quiz-v2` there is nothing to read here and the lookup falls
   * through to the default below. A `quiz-v1` row still carries one, and still
   * renders what it carried. */
  const strengthVal = solo ? (answers.soloStrength ?? [])[0] : (answers.strength ?? [])[0]
  const strengthLookup = solo ? SOLO_STRENGTH_REFLECTIONS : PARTNERED_STRENGTH_REFLECTIONS
  const strength =
    (strengthVal && strengthLookup[strengthVal]) ||
    (solo
      ? {
          title: 'You are taking time to reflect honestly',
          body: 'Pausing to understand past patterns before carrying them forward is a steady, practical strength in itself.',
        }
      : {
          title: 'You are pausing to look clearly',
          body: 'Taking two minutes to examine your own pattern before reacting is already a practical shift you control.',
        })

  const headline = solo
    ? 'A pattern worth naming before you carry it forward'
    : 'Here is the pattern your answers point toward'

  const refinementNote =
    angle && angle.id !== 'default'
      ? solo
        ? angle.soloNote
        : angle.partneredNote
      : null

  return {
    track,
    headline,
    summary,
    coOccurringNote,
    refinementNote,
    confidenceNote:
      'Patterns shift with stress, context, and who you are with. This reflection is a starting point based on your answers, not a diagnosis and not therapy.',
    strengthTitle: strength.title,
    strengthBody: strength.body,
  }
}

export type ExerciseConfig = {
  title: string
  subtitle: string
  showMessageCheck: boolean
  showEarlySignalsCheck: boolean
  questions: readonly {
    id: string
    prompt: string
    starters: readonly string[]
    placeholder: string
  }[]
  steps: readonly {
    id: string
    title: string
    detail: string
  }[]
  conversation: {
    openingPrompt: string
    openingQuickReplies: readonly string[]
    secondPrompt: string
    secondQuickReplies: readonly string[]
    thirdPrompt: string
    thirdQuickReplies: readonly string[]
  }
  practical: readonly {
    id: string
    title: string
    example: string
    why: string
  }[]
}

export function buildExerciseConfig(
  answers: QuizAnswers,
  primary: PathId,
): ExerciseConfig {
  const solo = isSolo(answers)
  const hasMessageIntent =
    !solo &&
    (primary === 'beforeYouSend' ||
      (answers.when ?? []).includes('Before I send a message I might regret') ||
      (answers.timing ?? []).includes('Over text, while we are apart'))

  if (solo) {
    return {
      title: 'Past Pattern Reflection',
      subtitle:
        'A two-minute private reflection to name one past cycle clearly, at your own pace, without assuming you are dating or ready to date.',
      showMessageCheck: false,
      showEarlySignalsCheck: true,
      questions: [
        {
          id: 'moment',
          prompt: '1. Think of one past moment that still comes to mind. What was the surface topic?',
          starters: [
            'Feeling unheard during a small disagreement',
            'Silence or distance after tension',
            'Trying to explain myself and feeling misread',
          ],
          placeholder: 'Optional private note (stays only in this tab)...',
        },
        {
          id: 'need',
          prompt: '2. Underneath that moment, what did you most wish had been understood or respected?',
          starters: [
            'To be taken seriously without having to raise my voice',
            'Space to cool down without being punished or ignored',
            'Honesty about what was really bothering both sides',
          ],
          placeholder: 'Optional private note...',
        },
        {
          id: 'carry',
          prompt: '3. What is one boundary or habit you want to keep for yourself going forward?',
          starters: [
            'Name what I feel earlier, before resentment builds',
            'Pause before replying when I feel defensive',
            'Notice early when a dynamic feels one-sided',
          ],
          placeholder: 'Optional private note...',
        },
      ],
      steps: [
        {
          id: 'name-fact',
          title: 'Separate the moment from the story',
          detail:
            'Recall one past disagreement in plain facts: what was said or left unsaid, before the conclusions that followed.',
        },
        {
          id: 'name-response',
          title: 'Notice how you protected yourself',
          detail:
            'Whether you spoke quickly, explained hard, or went quiet, see that response as an attempt to stay safe or be heard, not a personal flaw.',
        },
        {
          id: 'name-signal',
          title: 'Pick one early signal to watch for next time',
          detail:
            'Choose one small cue, such as tightening up, over-explaining, or shutting down, that tells you to slow down and check your own boundary.',
        },
      ],
      conversation: {
        openingPrompt:
          'If you look back at one recurring difficult moment, what usually happened first?',
        openingQuickReplies: [
          'Something small felt dismissive and I reacted fast',
          'I went quiet because bringing it up felt pointless',
          'I kept explaining my point and felt more unheard',
        ],
        secondPrompt:
          'When that happened, what felt most at stake for you underneath?',
        secondQuickReplies: [
          'Being respected and taken seriously',
          'Keeping the peace so it would not blow up',
          'Knowing whether the effort was mutual',
        ],
        thirdPrompt:
          'If a similar moment showed up again in the future, what is one grounded boundary or sentence you would want for yourself?',
        thirdQuickReplies: [
          'I want to say what matters calmly, once, instead of swallowing it',
          'I will take a short pause before answering while upset',
          'I will pay attention to whether repair actually happens afterwards',
        ],
      },
      practical: [
        {
          id: 'clarity-sentence',
          title: 'Name your own boundary early',
          example: '"I want to talk this through honestly, and I need us to keep the tone respectful."',
          why: 'Sets a clear standard early without waiting until resentment builds.',
        },
        {
          id: 'pause-return',
          title: 'Replace silent withdrawal with a clear pause',
          example: '"I am starting to shut down. I need twenty minutes, and then I want to come back to this."',
          why: 'Protects your calm while keeping your voice in the conversation.',
        },
        {
          id: 'early-signal',
          title: 'Watch how disagreements end, not just how they start',
          example: 'Ask yourself: after tension, is there genuine repair, or does it just get swept aside?',
          why: 'How repair works reveals far more about long-term fit than avoiding conflict altogether.',
        },
      ],
    }
  }

  return {
    title: 'Before You Respond',
    subtitle:
      'Try one calm reflection right now, private to this browser tab, before deciding whether to save your pattern.',
    showMessageCheck: hasMessageIntent,
    showEarlySignalsCheck: false,
    questions: [
      {
        id: 'fact',
        prompt: '1. Think of a recent tense moment. What happened in plain facts, without mind-reading?',
        starters: [
          'A short or sharp reply landed harder than expected',
          'A practical task or plan felt uneven',
          'I felt cut off or dismissed mid-conversation',
        ],
        placeholder: 'Optional private note (stays only in this tab)...',
      },
      {
        id: 'underneath',
        prompt: '2. Beneath the frustration, what actually mattered most to you in that moment?',
        starters: [
          'Feeling heard and taken seriously',
          'Knowing we are on the same team',
          'Having space to breathe before talking it through',
        ],
        placeholder: 'Optional private note...',
      },
      {
        id: 'steady',
        prompt: '3. What is one clear, honest sentence you could say without shrinking or attacking?',
        starters: [
          'I care about us and I want to say what stung without turning this into a fight.',
          'I feel myself getting defensive; can we take ten minutes and come back calmer?',
          'I felt unheard just now, and I want to explain what I meant clearly.',
        ],
        placeholder: 'Optional private note...',
      },
    ],
    steps: [
      {
        id: 'pause',
        title: 'Take ten seconds before replying',
        detail:
          'Notice the physical cue first (tight chest, urge to type fast, urge to shut down) and hold the reply for one slow breath.',
      },
      {
        id: 'separate',
        title: 'Separate what happened from what you assumed',
        detail:
          'Name the concrete fact first ("the message was brief") separately from the story ("they do not care").',
      },
      {
        id: 'speak',
        title: 'Lead with one honest need, not a verdict',
        detail:
          'Say what you actually want next ("I want to clear this up once we have ten quiet minutes") while keeping your own boundary intact.',
      },
    ],
    conversation: {
      openingPrompt:
        'What kind of moment tends to catch you off guard most right now?',
      openingQuickReplies: [
        'A tense text while we are apart',
        'Feeling dismissed in the middle of a busy evening',
        'The same disagreement starting up again',
      ],
      secondPrompt:
        'When that starts, what is the first urge you notice in yourself?',
      secondQuickReplies: [
        'Fire back or explain my side immediately',
        'Go quiet and pull away until it blows over',
        'Try to fix it fast even while I still feel hurt',
      ],
      thirdPrompt:
        'If you kept your own truth clear without escalating, which sentence feels closest to what you actually mean?',
      thirdQuickReplies: [
        'I want to talk about this properly once we both have ten quiet minutes.',
        'I felt unheard just now, and I want to share my side calmly.',
        'I think we are stepping into that familiar loop. Can we pause for a minute?',
      ],
    },
    practical: [
      {
        id: 'pause-line',
        title: 'Buy ten calm minutes without walking out',
        example: '"I want to hear you properly, and I am too heated right now. Give me ten minutes to steady myself."',
        why: 'Interrupts escalation without leaving the other person guessing if you have checked out.',
      },
      {
        id: 'clear-need',
        title: 'Say the real point without the sharpest edge',
        example: '"When that happened, I felt dismissed. I am not trying to blame you, I just want us to hear each other."',
        why: 'Keeps your own experience honest and clear while lowering defensiveness.',
      },
      {
        id: 'name-loop',
        title: 'Name the familiar cycle out loud',
        example: '"I think we are stepping into the same argument again. Can we slow down and check what we both need here?"',
        why: 'Shifts attention from fighting each other to noticing the repeating loop.',
      },
    ],
  }
}
