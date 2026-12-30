import { maybePseudo, type Locale } from '../i18n'
import type { PathId } from '../quiz'
import type { CoachingStyleId, RefinementAngleId } from '../quiz-engine'

export type QuizQuestionCopy = {
  text: string
  help?: string
  /** Map from canonical English option value -> localised display label. */
  options: Record<string, string>
}

export type LocalizedPatternProfile = {
  label: string
  secondarySummary: string
  looksLike: string
  triggers: string
  conversationImpact: string
  weeklyAdjustment: string
  pathHeadline: string
  pathBody: string
  soloHeadline: string
  soloBody: string
  pathDoes: string
  pathGives: readonly [string, string, string]
}

export type QuizUiCopy = {
  eyebrow: string
  privacyNote: string
  stepCounter: string // e.g. "{current} of {total}"
  multiHint: string // e.g. "Choose up to {max}."
  multiCounter: string // e.g. "{count} of {max} chosen"
  continueLabel: string
  backLabel: string
  skipLabel: string
  retakeLabel: string
  mirrorEyebrow: string
  mirrorHeadlinePartnered: string
  mirrorHeadlineSolo: string
  primaryPatternLabel: string
  secondaryTendencyLabel: string
  whatThisLooksLike: string
  commonTriggers: string
  conversationImpact: string
  weeklyAdjustment: string
  strengthEyebrow: string
  whyYouGotThisHeading: string
  transparencyHeading: string
  confidenceNote: string
  coOccurringNote: string
  refinePrompt: string
  refineApplied: string
  accuracyHeading: string
  accuracyOptions: {
    yes: string
    partly: string
    notReally: string
  }
  accuracyThanks: string
  nextStepEyebrow: string
  nextStepIntro: string
  nextStepBulletsHeading: string
  savePatternEyebrow: string
  savePatternHeadline: string
  savePatternBody: string
  /** The words in savePatternBody that link to creating an account. */
  savePatternBodyLink: string
  savePatternCta: string
  savePatternReassurance: string
  /* The result is read through two lenses. These four name them. */
  resultLensLabel: string
  resultTabPattern: string
  resultTabHelps: string
  resultHandoverCta: string
  stayHereNote: string
  safety: {
    firstEyebrow: string
    firstHeading: string
    firstBody: string
    firstBullets: readonly [string, string]
    openResourcesCta: string
    returnExerciseCta: string
    wellbeingEyebrow: string
    wellbeingHeadingSolo: string
    wellbeingHeadingPartnered: string
    wellbeingBody: string
    startBoundariesCta: string
    continueReflectionCta: string
    freeResourcesCta: string
    quickCheckSolo: string
    quickCheckPartnered: string
    quickCheckPrivacy: string
    safeToReflectCta: string
    unsureUnsafeCta: string
  }
  exercise: {
    eyebrow: string
    privacyBadge: string
    boundariesTitle: string
    boundariesSubtitle: string
    soloTitle: string
    soloSubtitle: string
    partneredTitle: string
    partneredSubtitle: string
    matchedPrefix: string
    matchedSuffix: string
    formatAriaLabel: string
    styles: Record<CoachingStyleId, { shortLabel: string; description: string }>
    combineAnswersCta: string
    privateSummaryHeading: string
    clearNotesCta: string
    stepsHint: string
    stepsProgress: string // "{done} of {total}"
    stepsDoneNote: string
    conversationStep: string // "{current} / 3"
    conversationPlaceholder: string
    conversationContinue: string
    conversationSummaryHeading: string
    conversationTryAnother: string
    practicalWhyPrefix: string
    practicalChosen: string
    practicalPick: string
    practicalNote: string
    messageCheckOpen: string
    messageCheckHide: string
    messageCheckPrivacy: string
    messageDraftLabel: string
    messageDraftPlaceholder: string
    messageNeedLabel: string
    messageNeedPlaceholder: string
    messagePauseHeading: string
    messagePauseItems: readonly [string, string, string]
    earlySignalsEyebrow: string
    earlySignalsHint: string
    earlySignals: readonly [string, string, string]
  }
  refinementLabels: Record<RefinementAngleId, string>
}

export type QuizDictionary = {
  ui: QuizUiCopy
  questions: Record<string, QuizQuestionCopy>
  profiles: Record<PathId, LocalizedPatternProfile>
}

const EN_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Your pattern',
    privacyNote: 'About two minutes. Private, no account needed.',
    stepCounter: '{current} of {total}',
    multiHint: 'Choose up to {max}.',
    multiCounter: '{count} of {max} selected',
    continueLabel: 'Continue',
    backLabel: 'Back',
    skipLabel: 'Skip this one',
    retakeLabel: 'Start again',
    mirrorEyebrow: 'Your pattern reflection',
    mirrorHeadlinePartnered: 'Here is the pattern your answers point toward',
    mirrorHeadlineSolo: 'A pattern worth naming before you carry it forward',
    primaryPatternLabel: 'Primary pattern',
    secondaryTendencyLabel: 'Secondary tendency',
    whatThisLooksLike: 'What it looks like',
    commonTriggers: 'What usually triggers it',
    conversationImpact: 'How it affects conversations',
    weeklyAdjustment: 'One practical adjustment to try this week',
    strengthEyebrow: 'What you already bring',
    whyYouGotThisHeading: 'Why you got this result',
    transparencyHeading: 'How to read this',
    confidenceNote:
      'Patterns shift with stress, context, and who you are with. This reflection is a starting point based on your answers, not a diagnosis and not therapy.',
    coOccurringNote:
      'Because you selected more than one reaction or trigger, this reflection holds those tendencies side by side instead of forcing a single rigid label.',
    refinePrompt: 'Does another angle fit closer right now?',
    refineApplied: 'View adjusted',
    accuracyHeading: 'Did this feel accurate?',
    accuracyOptions: {
      yes: 'Very close',
      partly: 'Partly',
      notReally: 'Not really',
    },
    accuracyThanks: 'Thank you. That helps make these reflections clearer.',
    nextStepEyebrow: 'Where to start',
    nextStepIntro:
      'If you decide to bring this reflection into KooS later, this is the part built for the pattern you described.',
    nextStepBulletsHeading: 'What it gives you',
    savePatternEyebrow: 'When you are ready',
    savePatternHeadline: 'Save this pattern and carry it into KooS',
    savePatternBody:
      'Your reflection stays free to read here with no account. Create an account only if you want to keep this starting point and continue inside KooS.',
    savePatternBodyLink: 'Create an account',
    savePatternCta: 'Save my pattern in KooS',
    savePatternReassurance:
      'Free to start. Private to you. Your answers are never shared with anyone else.',
    stayHereNote: 'Or stay right here and keep working through the private reflection above.',
    resultLensLabel: 'Which part of your result to read',
    resultTabPattern: 'Your pattern',
    resultTabHelps: 'What helps',
    resultHandoverCta: 'See what would help most →',
    safety: {
      firstEyebrow: 'Boundary and safety check',
      firstHeading: 'Your safety and steadiness come first',
      firstBody:
        'Communication exercises that focus on softening messages or cooling down tension are not meant for situations involving threats, intimidation, coercion, or fear of disagreeing. You should never be asked to shrink your boundaries to keep someone else calm.',
      firstBullets: [
        'Free, confidential support is available right now without creating an account or sharing personal details here.',
        'Nothing you tapped in this safety check is stored or sent anywhere.',
      ],
      openResourcesCta: 'Open free safety resources',
      returnExerciseCta: 'Return to reflection exercise',
      wellbeingEyebrow: 'Gentle wellbeing check',
      wellbeingHeadingSolo: 'It sounds like past conflict left real weight behind',
      wellbeingHeadingPartnered:
        'It sounds like things have felt heavy and unresolved lately',
      wellbeingBody:
        'Before trying a communication exercise, check what would actually feel most supportive right now. When tension stays unresolved for days, the right first step is often personal steadiness and clear boundaries, not polishing how you word a message.',
      startBoundariesCta: 'Start with personal boundaries',
      continueReflectionCta: 'Continue to my reflection',
      freeResourcesCta: 'Free safety resources',
      quickCheckSolo:
        'Quick safety check: are you currently dealing with threats, intimidation, or feeling unsafe?',
      quickCheckPartnered:
        'Quick safety check: do you ever feel unsafe, threatened, or afraid to disagree?',
      quickCheckPrivacy:
        'Private to this browser tab. This choice is never saved or sent.',
      safeToReflectCta: 'I feel safe to reflect',
      unsureUnsafeCta: 'Not sure or sometimes unsafe',
    },
    exercise: {
      eyebrow: 'Try one small reflection first',
      privacyBadge: 'No account needed · Never saved',
      boundariesTitle: 'Personal boundaries and steadiness check',
      boundariesSubtitle:
        'Start by getting clear on what feels steady and respectful for you, without any pressure to smooth things over.',
      soloTitle: 'Past Pattern Reflection',
      soloSubtitle:
        'A two-minute private reflection to name one past cycle clearly, at your own pace, without assuming you are dating or ready to date.',
      partneredTitle: 'Before You Respond',
      partneredSubtitle:
        'Try one calm reflection right now, private to this browser tab, before deciding whether to save your pattern.',
      matchedPrefix: 'Matched to your preference:',
      matchedSuffix: 'You can switch formats anytime below.',
      formatAriaLabel: 'Reflection format',
      styles: {
        questions: {
          shortLabel: 'Short questions',
          description:
            'Three calm prompts to help you untangle what happened before acting.',
        },
        steps: {
          shortLabel: 'Clear steps',
          description:
            'A simple three-step sequence you can check off at your own pace.',
        },
        conversation: {
          shortLabel: 'Guided back-and-forth',
          description:
            'A short three-turn reflection that stays strictly inside this browser tab.',
        },
        practical: {
          shortLabel: 'Practical ideas',
          description:
            'Low-pressure phrasing and concrete small options with clear reasoning.',
        },
      },
      combineAnswersCta: 'Bring these three answers together',
      privateSummaryHeading: 'Your private reflection summary',
      clearNotesCta: 'Clear local notes',
      stepsHint: 'Tap each step as you read through it',
      stepsProgress: '{done} of {total} done',
      stepsDoneNote:
        'That is the entire pause sequence. Even repeating step one once this week changes how the next moment unfolds.',
      conversationStep: 'Step {current} of 3',
      conversationPlaceholder: 'Or write a short line in your own words...',
      conversationContinue: 'Continue',
      conversationSummaryHeading: 'What you just clarified',
      conversationTryAnother: 'Try another situation',
      practicalWhyPrefix: 'Why this works:',
      practicalChosen: 'Chosen for this week',
      practicalPick: 'Pick this to try',
      practicalNote:
        'Keep that single phrasing handy this week. Small, repeatable wording shifts tend to stick better than big resolutions.',
      messageCheckOpen:
        'Have a message in mind? Check how it might land privately',
      messageCheckHide: 'Hide private message perspective check',
      messageCheckPrivacy: 'Stays strictly in this tab. Nothing is sent or stored.',
      messageDraftLabel: 'Draft sentence (optional)',
      messageDraftPlaceholder: 'Write the message you are thinking of sending...',
      messageNeedLabel:
        'What do you actually want them to understand from the first line?',
      messageNeedPlaceholder:
        'For example: I care, and I felt unheard earlier.',
      messagePauseHeading: 'Quick pause check before sending:',
      messagePauseItems: [
        '1. Does the first line state your real point clearly without mind-reading?',
        '2. Does it protect your own boundary without needing to attack or shrink?',
        '3. Would this land better spoken calmly later instead of over text?',
      ],
      earlySignalsEyebrow: 'Early signals check (optional)',
      earlySignalsHint:
        'Tap any signal you want to notice earlier in future relationships.',
      earlySignals: [
        'I notice myself shrinking or editing honest thoughts to avoid blow-ups.',
        'Small disagreements regularly go unmentioned afterwards with no real repair.',
        'I keep explaining myself carefully yet still walk away feeling unheard.',
      ],
    },
    refinementLabels: {
      default: 'Keep original reflection',
      quiet_distance: 'More about pulling back or going quiet',
      fast_escalation: 'More about how quickly things heat up',
      timing_overwhelm: 'More about exhaustion, timing, or messaging',
      repeating_loop: 'More about the same cycle returning',
    },
  },
  questions: {
    status: {
      text: 'Where are you right now?',
      options: {
        'Dating someone': 'Dating someone',
        'In a committed relationship': 'In a committed relationship',
        'Married or engaged': 'Married or engaged',
        'Single at the moment': 'Single at the moment',
        'Separated or divorced': 'Separated or divorced',
      },
    },
    state: {
      text: 'How does it feel at the moment?',
      options: {
        'Good, most of the time': 'Good, most of the time',
        'Good, with some hard patches': 'Good, with some hard patches',
        'A real mix': 'A real mix',
        'Harder than it has been': 'Harder than it has been',
        'I would rather not say': 'I would rather not say',
      },
    },
    escalates: {
      text: 'When a disagreement happens, how often does it end up being about something worse than the thing it started as?',
      help: 'This is the one we will ask you again later, so you can see it change.',
      options: {
        'Almost always': 'Almost always',
        Often: 'Often',
        Sometimes: 'Sometimes',
        Rarely: 'Rarely',
        'Almost never': 'Almost never',
      },
    },
    reaction: {
      text: 'In the moment, what do you usually do?',
      help: 'Choose up to two if your reaction shifts depending on the moment.',
      options: {
        'Answer straight away, sometimes heated':
          'Answer straight away, sometimes heated',
        'Explain myself, or defend my side': 'Explain myself, or defend my side',
        'Go quiet, or walk away': 'Go quiet, or walk away',
        'Try to fix it right there': 'Try to fix it right there',
        'Take time before I say anything': 'Take time before I say anything',
      },
    },
    trigger: {
      text: 'What does it usually start over?',
      help: 'Choose up to two that come up most often, not just the worst one.',
      options: {
        Money: 'Money',
        'Time, chores, who does what': 'Time, chores, who does what',
        'Feeling unheard or dismissed': 'Feeling unheard or dismissed',
        'Family, or people outside the two of you':
          'Family, or people outside the two of you',
        'Something small that was not really the thing':
          'Something small that was not really the thing',
      },
    },
    timing: {
      text: 'When does it tend to go wrong?',
      options: {
        'Late at night': 'Late at night',
        'Over text, while we are apart': 'Over text, while we are apart',
        'In the rush of the morning': 'In the rush of the morning',
        'When one of us is already stretched thin':
          'When one of us is already stretched thin',
        'There is no pattern I can see': 'There is no pattern I can see',
      },
    },
    repair: {
      text: 'Once it has blown over, what usually happens?',
      help: 'How a disagreement ends matters more than how loud it got.',
      options: {
        'We talk it through properly': 'We talk it through properly',
        'One of us apologises and we move on':
          'One of us apologises and we move on',
        'It fades out without being resolved':
          'It fades out without being resolved',
        'It is never mentioned again': 'It is never mentioned again',
        'It stays in the air for days': 'It stays in the air for days',
      },
    },
    challenge: {
      text: 'What is hardest for you?',
      options: {
        'Saying what I actually mean': 'Saying what I actually mean',
        'Staying steady when it gets heated':
          'Staying steady when it gets heated',
        'Understanding where they are coming from':
          'Understanding where they are coming from',
        'Stopping a disagreement escalating':
          'Stopping a disagreement escalating',
        'The same thing happening again and again':
          'The same thing happening again and again',
      },
    },
    goal: {
      text: 'If one thing changed, what would it be?',
      options: {
        'We talk more openly': 'We talk more openly',
        'We argue without it turning into a wound':
          'We argue without it turning into a wound',
        'We feel close again': 'We feel close again',
        'I understand myself better': 'I understand myself better',
        'We break the pattern we keep repeating':
          'We break the pattern we keep repeating',
      },
    },
    strength: {
      text: 'What do you already do that helps you handle difficult moments?',
      help: 'Even one small personal habit counts. This shapes how your reflection begins.',
      options: {
        'I care deeply about making things right':
          'I care deeply about making things right',
        'I am willing to look at my own part':
          'I am willing to look at my own part',
        'I can usually steady myself once I have space':
          'I can usually steady myself once I have space',
        'I try to be honest about what I feel':
          'I try to be honest about what I feel',
        'Not sure right now': 'Not sure right now',
      },
    },
    when: {
      text: 'When would you want KooS there?',
      help: 'Choose up to three.',
      options: {
        'When I am upset and need to settle':
          'When I am upset and need to settle',
        'Before a conversation I am dreading':
          'Before a conversation I am dreading',
        'Before I send a message I might regret':
          'Before I send a message I might regret',
        'After an argument, to work out what happened':
          'After an argument, to work out what happened',
        'When I notice the same problem returning':
          'When I notice the same problem returning',
      },
    },
    guide: {
      text: 'How should KooS talk to you?',
      options: {
        'Short questions that make me think':
          'Short questions that make me think',
        'Clear steps to follow': 'Clear steps to follow',
        'A conversation, where I explain the situation':
          'A conversation, where I explain the situation',
        'Practical suggestions I can use straight away':
          'Practical suggestions I can use straight away',
      },
    },
    soloLooking: {
      text: 'Looking back, what came up most often?',
      help: 'Choose up to two if more than one theme showed up.',
      options: {
        'Not being able to talk about the hard things':
          'Not being able to talk about the hard things',
        'Trust, once it was damaged': 'Trust, once it was damaged',
        'The same argument, over and over': 'The same argument, over and over',
        'Drifting apart without a row': 'Drifting apart without a row',
        'I could not say what I actually needed':
          'I could not say what I actually needed',
      },
    },
    soloReaction: {
      text: 'When it got difficult, what did you usually do?',
      help: 'Choose up to two if your reaction shifted depending on the moment.',
      options: {
        'Answered straight away, sometimes heated':
          'Answered straight away, sometimes heated',
        'Explained myself, or defended my side':
          'Explained myself, or defended my side',
        'Went quiet, or walked away': 'Went quiet, or walked away',
        'Tried to fix it right there': 'Tried to fix it right there',
        'Took time before I said anything': 'Took time before I said anything',
      },
    },
    soloPattern: {
      text: 'Has any of that shown up with more than one person?',
      help: 'An honest answer here is more useful than a flattering one.',
      options: {
        'Yes, more than once': 'Yes, more than once',
        'Once or twice': 'Once or twice',
        'Not that I have noticed': 'Not that I have noticed',
        'I have not thought about it that way':
          'I have not thought about it that way',
      },
    },
    soloTrigger: {
      text: 'What did it usually start over?',
      help: 'Choose up to two that came up most often, not just the worst one.',
      options: {
        Money: 'Money',
        'Time, and who did what': 'Time, and who did what',
        'Feeling unheard or dismissed': 'Feeling unheard or dismissed',
        'Family, or people outside it': 'Family, or people outside it',
        'Something small that was not really the thing':
          'Something small that was not really the thing',
      },
    },
    soloRepair: {
      text: 'Once a row had blown over, how did it usually end?',
      options: {
        'It got talked through properly': 'It got talked through properly',
        'Someone apologised and it moved on':
          'Someone apologised and it moved on',
        'It faded out, unresolved': 'It faded out, unresolved',
        'It was never mentioned again': 'It was never mentioned again',
        'It sat there for days': 'It sat there for days',
      },
    },
    soloStrength: {
      text: 'What did you do well, even then?',
      help: 'This is the part worth keeping.',
      options: {
        'Stayed kind when it was hard': 'Stayed kind when it was hard',
        'Was honest, even when it cost me': 'Was honest, even when it cost me',
        'Kept showing up': 'Kept showing up',
        'Knew when to give space': 'Knew when to give space',
        'I could not say yet': 'I could not say yet',
      },
    },
    soloGoal: {
      text: 'What would you want to be different next time?',
      options: {
        'Say what I mean, earlier': 'Say what I mean, earlier',
        'Stay steady when it gets heated': 'Stay steady when it gets heated',
        'Notice a pattern before it repeats':
          'Notice a pattern before it repeats',
        'Understand myself and what I need':
          'Understand myself and what I need',
        'Prepare myself for a healthier future relationship':
          'Prepare myself for a healthier future relationship',
      },
    },
  },
  profiles: {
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
      pathHeadline: 'You answer fast, and you pay for it afterwards',
      pathBody:
        'The gap between feeling something and saying it is where most of the damage happens. KooS starts there: a short pause, two questions, and the thing you actually meant.',
      soloHeadline: 'The gap between feeling it and saying it',
      soloBody:
        'That gap is where most of the damage happened, and it is the most practical thing to change before the next relationship rather than during it. KooS starts there: a short pause, two questions, and the thing you actually meant.',
      pathDoes:
        'Catches you in the ten seconds before you say the thing you cannot take back.',
      pathGives: [
        'A pause, right when you feel it rising',
        'Two questions that get you to what you actually mean',
        'The sentence you meant, ready to say',
      ],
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
      pathHeadline: 'The message you are about to send is the one to look at',
      pathBody:
        'Written words land harder than spoken ones and they stay there. KooS reads it with you first, and asks what you want them to feel when they read it.',
      soloHeadline: 'The message you are about to send is the one to look at',
      soloBody:
        'Written words land harder than spoken ones and they stay there. KooS reads it with you first, and asks what you want them to feel when they read it.',
      pathDoes:
        'Reads the message with you before it goes, while you can still change it.',
      pathGives: [
        'How it is likely to land when they read it',
        'What it says that you did not mean to say',
        'The same point, without the part that wounds',
      ],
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
      pathHeadline: 'You are both right about something',
      pathBody:
        'Most arguments are two reasonable people describing different halves of the same thing. KooS helps you hold both at once, which is harder than it sounds and changes everything.',
      soloHeadline: 'Going quiet is a position too',
      soloBody:
        'Withdrawing feels like avoiding a fight, and it usually reads as leaving. KooS helps you say the thing that is actually true for you while there is still a conversation to have.',
      pathDoes:
        'Separates what actually happened from what you concluded about it.',
      pathGives: [
        'Your side, written down clearly',
        'Their side, taken seriously',
        'The part you both already agree on',
      ],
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
      pathHeadline: 'It is the same argument, wearing different clothes',
      pathBody:
        'A pattern you can name is a pattern you can interrupt. KooS keeps track of what keeps coming back, and what actually worked last time.',
      soloHeadline: 'It followed you, and that is worth knowing',
      soloBody:
        'A pattern that turns up with more than one person is the most useful thing you can bring to the next relationship. A pattern you can name is one you can interrupt.',
      pathDoes:
        'Keeps track of the argument you keep having, and what ended it last time.',
      pathGives: [
        'The pattern, named, so you can see it coming',
        'What worked last time, and what made it worse',
        'A quiet warning when it starts again',
      ],
    },
  },
}

const ES_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Tu patrón',
    privacyNote: 'Unos dos minutos. Privado, sin cuenta.',
    stepCounter: '{current} de {total}',
    multiHint: 'Elige hasta {max}.',
    multiCounter: '{count} de {max} elegidas',
    continueLabel: 'Continuar',
    backLabel: 'Atrás',
    skipLabel: 'Saltar esta',
    retakeLabel: 'Empezar de nuevo',
    mirrorEyebrow: 'Espejo de tu patrón',
    mirrorHeadlinePartnered: 'Este es el patrón hacia el que apuntan tus respuestas',
    mirrorHeadlineSolo: 'Un patrón que vale la pena nombrar antes de llevarlo adelante',
    primaryPatternLabel: 'Patrón principal',
    secondaryTendencyLabel: 'Tendencia secundaria',
    whatThisLooksLike: 'Cómo suele verse',
    commonTriggers: 'Detonantes frecuentes',
    conversationImpact: 'Cómo puede afectar la conversación',
    weeklyAdjustment: 'Un ajuste práctico para probar esta semana',
    strengthEyebrow: 'Lo que ya aportas',
    whyYouGotThisHeading: 'Por qué recibiste esta reflexión',
    transparencyHeading: 'Cómo leer esto',
    confidenceNote:
      'Los patrones cambian según el estrés, el contexto y la persona con la que estás. Esta reflexión es un punto de partida basado en tus respuestas, no un diagnóstico ni terapia.',
    coOccurringNote:
      'Como elegiste más de una reacción o detonante, esta reflexión mantiene ambas tendencias juntas en lugar de forzarte a una sola etiqueta.',
    refinePrompt: '¿Otro enfoque encaja mejor en este momento?',
    refineApplied: 'Vista ajustada',
    accuracyHeading: '¿Qué tan cerca se siente esto?',
    accuracyOptions: {
      yes: 'Muy cerca',
      partly: 'En parte',
      notReally: 'No mucho',
    },
    accuracyThanks: 'Gracias. Esto ayuda a que estas reflexiones sean más claras.',
    nextStepEyebrow: 'Punto de partida sugerido en KooS',
    nextStepIntro:
      'Si más adelante decides llevar esta reflexión a KooS, esta es la parte pensada para el patrón que describiste.',
    nextStepBulletsHeading: 'Lo que te ofrece',
    savePatternEyebrow: 'Cuando quieras',
    savePatternHeadline: 'Guarda este patrón y llévalo a KooS',
    savePatternBody:
      'Puedes leer esta reflexión gratis aquí sin crear cuenta. Crea una cuenta solo si deseas guardar este punto de partida y seguir dentro de KooS.',
    savePatternBodyLink: 'Crea una cuenta',
    savePatternCta: 'Guardar mi patrón en KooS',
    savePatternReassurance:
      'Gratis para empezar. Privado para ti. Tus respuestas nunca se comparten con nadie.',
    stayHereNote: 'O quédate aquí y sigue trabajando en la reflexión privada de arriba.',
    resultLensLabel: 'Qué parte de tu resultado leer',
    resultTabPattern: 'Tu patrón',
    resultTabHelps: 'Qué ayuda',
    resultHandoverCta: 'Ver qué te ayudaría más →',
    safety: {
      firstEyebrow: 'Revisión de límites y seguridad',
      firstHeading: 'Tu seguridad y tranquilidad van primero',
      firstBody:
        'Los ejercicios de comunicación centrados en suavizar mensajes o bajar la tensión no están pensados para situaciones con amenazas, intimidación, coerción o miedo a discrepar. Nunca deberías tener que encoger tus límites para mantener calmada a otra persona.',
      firstBullets: [
        'Hay apoyo gratuito y confidencial disponible ahora mismo sin crear una cuenta ni compartir datos personales aquí.',
        'Nada de lo que marcaste en esta revisión de seguridad se guarda ni se envía.',
      ],
      openResourcesCta: 'Abrir recursos gratuitos de seguridad',
      returnExerciseCta: 'Volver al ejercicio de reflexión',
      wellbeingEyebrow: 'Pausa suave de bienestar',
      wellbeingHeadingSolo: 'Parece que los conflictos pasados dejaron un peso real',
      wellbeingHeadingPartnered:
        'Parece que últimamente las cosas se han sentido pesadas y sin resolver',
      wellbeingBody:
        'Antes de intentar un ejercicio de comunicación, revisa qué te apoyaría de verdad hoy. Cuando la tensión queda sin resolver durante días, el primer paso suele ser estabilidad personal y límites claros, no pulir cómo redactas un mensaje.',
      startBoundariesCta: 'Empezar con límites personales',
      continueReflectionCta: 'Continuar con mi reflexión',
      freeResourcesCta: 'Recursos gratuitos de seguridad',
      quickCheckSolo:
        'Revisión rápida de seguridad: ¿estás enfrentando amenazas, intimidación o sensación de inseguridad en este momento?',
      quickCheckPartnered:
        'Revisión rápida de seguridad: ¿alguna vez te sientes inseguro, amenazado o con miedo a discrepar?',
      quickCheckPrivacy:
        'Privado en esta pestaña. Esta elección nunca se guarda ni se envía.',
      safeToReflectCta: 'Me siento seguro para reflexionar',
      unsureUnsafeCta: 'No estoy seguro o a veces inseguro',
    },
    exercise: {
      eyebrow: 'Prueba una pequeña reflexión primero',
      privacyBadge: 'Sin cuenta · Nunca se guarda',
      boundariesTitle: 'Revisión de límites personales y calma',
      boundariesSubtitle:
        'Empieza aclarando qué se siente estable y respetuoso para ti, sin ninguna presión de suavizar las cosas.',
      soloTitle: 'Reflexión sobre patrones pasados',
      soloSubtitle:
        'Una reflexión privada de dos minutos para nombrar un ciclo pasado con claridad, a tu ritmo, sin asumir que estás saliendo con alguien.',
      partneredTitle: 'Antes de responder',
      partneredSubtitle:
        'Prueba una reflexión tranquila ahora mismo, privada en esta pestaña, antes de decidir si guardar tu patrón.',
      matchedPrefix: 'Según tu preferencia:',
      matchedSuffix: 'Puedes cambiar de formato en cualquier momento abajo.',
      formatAriaLabel: 'Formato de reflexión',
      styles: {
        questions: {
          shortLabel: 'Preguntas breves',
          description:
            'Tres preguntas tranquilas para desenredar lo ocurrido antes de actuar.',
        },
        steps: {
          shortLabel: 'Pasos claros',
          description:
            'Una secuencia sencilla de tres pasos que puedes marcar a tu ritmo.',
        },
        conversation: {
          shortLabel: 'Ida y vuelta guiado',
          description:
            'Una reflexión breve en tres turnos que permanece solo en esta pestaña.',
        },
        practical: {
          shortLabel: 'Ideas prácticas',
          description:
            'Frases de baja presión y opciones concretas con explicación clara.',
        },
      },
      combineAnswersCta: 'Unir estas tres respuestas',
      privateSummaryHeading: 'Tu resumen privado de reflexión',
      clearNotesCta: 'Borrar notas locales',
      stepsHint: 'Marca cada paso a medida que lo lees',
      stepsProgress: '{done} de {total} completados',
      stepsDoneNote:
        'Esa es toda la secuencia de pausa. Incluso repetir solo el paso uno esta semana cambia cómo se desarrolla el siguiente momento.',
      conversationStep: 'Paso {current} de 3',
      conversationPlaceholder: 'O escribe una línea corta con tus palabras...',
      conversationContinue: 'Continuar',
      conversationSummaryHeading: 'Lo que acabas de aclarar',
      conversationTryAnother: 'Probar otra situación',
      practicalWhyPrefix: 'Por qué funciona:',
      practicalChosen: 'Elegida para esta semana',
      practicalPick: 'Elegir para probar',
      practicalNote:
        'Ten a mano esa única frase esta semana. Los pequeños cambios repetibles suelen quedarse mejor que las grandes promesas.',
      messageCheckOpen:
        '¿Tienes un mensaje en mente? Revisa en privado cómo podría caer',
      messageCheckHide: 'Ocultar revisión privada de mensaje',
      messageCheckPrivacy: 'Permanece solo en esta pestaña. Nada se envía ni se guarda.',
      messageDraftLabel: 'Borrador de frase (opcional)',
      messageDraftPlaceholder: 'Escribe el mensaje que piensas enviar...',
      messageNeedLabel:
        '¿Qué quieres realmente que la otra persona entienda desde la primera línea?',
      messageNeedPlaceholder:
        'Por ejemplo: Me importas, y antes sentí que no me escuchabas.',
      messagePauseHeading: 'Pausa rápida antes de enviar:',
      messagePauseItems: [
        '1. ¿La primera línea expresa tu punto real con claridad sin adivinar intenciones?',
        '2. ¿Protege tu propio límite sin atacar ni encogerte?',
        '3. ¿Se recibiría mejor dicho con calma en persona en lugar de por texto?',
      ],
      earlySignalsEyebrow: 'Revisión de señales tempranas (opcional)',
      earlySignalsHint:
        'Marca cualquier señal que quieras notar antes en futuras relaciones.',
      earlySignals: [
        'Noto que me encojo o edito pensamientos honestos para evitar explosiones.',
        'Los pequeños desacuerdos suelen quedar sin mencionarse y sin reparación real.',
        'Sigo explicándome con cuidado pero termino sintiendo que no me escucharon.',
      ],
    },
    refinementLabels: {
      default: 'Mantener reflexión original',
      quiet_distance: 'Más sobre apartarme o quedarme en silencio',
      fast_escalation: 'Más sobre lo rápido que sube la tensión',
      timing_overwhelm: 'Más sobre cansancio, momento o mensajes',
      repeating_loop: 'Más sobre el mismo ciclo que vuelve',
    },
  },
  questions: {
    status: {
      text: '¿Dónde estás en este momento?',
      options: {
        'Dating someone': 'Saliendo con alguien',
        'In a committed relationship': 'En una relación estable',
        'Married or engaged': 'Casado o comprometido',
        'Single at the moment': 'Soltero en este momento',
        'Separated or divorced': 'Separado o divorciado',
      },
    },
    state: {
      text: '¿Cómo se siente en este momento?',
      options: {
        'Good, most of the time': 'Bien, la mayor parte del tiempo',
        'Good, with some hard patches': 'Bien, con algunos tramos difíciles',
        'A real mix': 'Una verdadera mezcla',
        'Harder than it has been': 'Más difícil de lo que solía ser',
        'I would rather not say': 'Prefiero no decirlo',
      },
    },
    escalates: {
      text: 'Cuando hay un desacuerdo, ¿con qué frecuencia termina siendo sobre algo peor que aquello con lo que empezó?',
      help: 'Esta es la pregunta que volveremos a hacerte más adelante para que veas el cambio.',
      options: {
        'Almost always': 'Casi siempre',
        Often: 'A menudo',
        Sometimes: 'A veces',
        Rarely: 'Rara vez',
        'Almost never': 'Casi nunca',
      },
    },
    reaction: {
      text: 'En el momento, ¿qué sueles hacer?',
      help: 'Elige hasta dos si tu reacción cambia según el momento.',
      options: {
        'Answer straight away, sometimes heated':
          'Responder de inmediato, a veces acalorado',
        'Explain myself, or defend my side':
          'Explicarme o defender mi postura',
        'Go quiet, or walk away': 'Quedarme en silencio o alejarme',
        'Try to fix it right there': 'Intentar arreglarlo en ese instante',
        'Take time before I say anything':
          'Tomarme un tiempo antes de decir algo',
      },
    },
    trigger: {
      text: '¿Por qué suele empezar?',
      help: 'Elige hasta dos de los que aparecen con más frecuencia.',
      options: {
        Money: 'Dinero',
        'Time, chores, who does what': 'Tiempo, tareas, quién hace qué',
        'Feeling unheard or dismissed': 'Sentirme no escuchado o descartado',
        'Family, or people outside the two of you':
          'Familia o personas fuera de ustedes dos',
        'Something small that was not really the thing':
          'Algo pequeño que en realidad no era el tema',
      },
    },
    timing: {
      text: '¿Cuándo suele torcerse?',
      options: {
        'Late at night': 'Tarde por la noche',
        'Over text, while we are apart':
          'Por mensaje de texto, cuando estamos separados',
        'In the rush of the morning': 'Con las prisas de la mañana',
        'When one of us is already stretched thin':
          'Cuando uno de los dos ya está al límite',
        'There is no pattern I can see': 'No veo un patrón claro',
      },
    },
    repair: {
      text: 'Cuando pasa la tormenta, ¿qué suele ocurrir?',
      help: 'Cómo termina un desacuerdo importa más que qué tan fuerte fue.',
      options: {
        'We talk it through properly': 'Lo hablamos bien a fondo',
        'One of us apologises and we move on':
          'Uno se disculpa y seguimos adelante',
        'It fades out without being resolved':
          'Se desvanece sin llegar a resolverse',
        'It is never mentioned again': 'No se vuelve a mencionar nunca',
        'It stays in the air for days': 'Queda en el aire durante días',
      },
    },
    challenge: {
      text: '¿Qué te resulta más difícil?',
      options: {
        'Saying what I actually mean': 'Decir lo que realmente quiero decir',
        'Staying steady when it gets heated':
          'Mantener la calma cuando se calienta',
        'Understanding where they are coming from':
          'Entender de dónde viene la otra persona',
        'Stopping a disagreement escalating':
          'Evitar que un desacuerdo escale',
        'The same thing happening again and again':
          'Que ocurra lo mismo una y otra vez',
      },
    },
    goal: {
      text: 'Si una cosa cambiara, ¿cuál sería?',
      options: {
        'We talk more openly': 'Hablamos con más apertura',
        'We argue without it turning into a wound':
          'Discutimos sin que se convierta en una herida',
        'We feel close again': 'Volvemos a sentirnos cerca',
        'I understand myself better': 'Me entiendo mejor a mí mismo',
        'We break the pattern we keep repeating':
          'Rompemos el patrón que seguimos repitiendo',
      },
    },
    strength: {
      text: '¿Qué haces ya que te ayuda a manejar momentos difíciles?',
      help: 'Incluso un hábito pequeño cuenta. Esto da forma al inicio de tu reflexión.',
      options: {
        'I care deeply about making things right':
          'Me importa de verdad arreglar las cosas',
        'I am willing to look at my own part':
          'Estoy dispuesto a mirar mi propia parte',
        'I can usually steady myself once I have space':
          'Suelo recuperar la calma cuando tengo espacio',
        'I try to be honest about what I feel':
          'Intento ser honesto sobre lo que siento',
        'Not sure right now': 'No estoy seguro ahora mismo',
      },
    },
    when: {
      text: '¿Cuándo te gustaría tener a KooS ahí?',
      help: 'Elige hasta tres.',
      options: {
        'When I am upset and need to settle':
          'Cuando estoy alterado y necesito calmarme',
        'Before a conversation I am dreading':
          'Antes de una conversación que temo',
        'Before I send a message I might regret':
          'Antes de enviar un mensaje del que pueda arrepentirme',
        'After an argument, to work out what happened':
          'Después de una discusión, para entender qué pasó',
        'When I notice the same problem returning':
          'Cuando noto que vuelve el mismo problema',
      },
    },
    guide: {
      text: '¿Cómo debería hablarte KooS?',
      options: {
        'Short questions that make me think':
          'Preguntas cortas que me hagan pensar',
        'Clear steps to follow': 'Pasos claros a seguir',
        'A conversation, where I explain the situation':
          'Una conversación donde explico la situación',
        'Practical suggestions I can use straight away':
          'Sugerencias prácticas que pueda usar de inmediato',
      },
    },
    soloLooking: {
      text: 'Mirando atrás, ¿qué aparecía con más frecuencia?',
      help: 'Elige hasta dos si apareció más de un tema.',
      options: {
        'Not being able to talk about the hard things':
          'No poder hablar de las cosas difíciles',
        'Trust, once it was damaged': 'La confianza, una vez dañada',
        'The same argument, over and over': 'La misma discusión una y otra vez',
        'Drifting apart without a row': 'Distanciarse sin una pelea abierta',
        'I could not say what I actually needed':
          'No lograba decir lo que realmente necesitaba',
      },
    },
    soloReaction: {
      text: 'Cuando se ponía difícil, ¿qué solías hacer?',
      help: 'Elige hasta dos si tu reacción cambiaba según el momento.',
      options: {
        'Answered straight away, sometimes heated':
          'Respondía de inmediato, a veces acalorado',
        'Explained myself, or defended my side':
          'Me explicaba o defendía mi postura',
        'Went quiet, or walked away': 'Me quedaba en silencio o me alejaba',
        'Tried to fix it right there': 'Intentaba arreglarlo en el acto',
        'Took time before I said anything':
          'Me tomaba tiempo antes de decir algo',
      },
    },
    soloPattern: {
      text: '¿Algo de eso ha aparecido con más de una persona?',
      help: 'Una respuesta honesta aquí sirve más que una halagadora.',
      options: {
        'Yes, more than once': 'Sí, más de una vez',
        'Once or twice': 'Una o dos veces',
        'Not that I have noticed': 'No que yo haya notado',
        'I have not thought about it that way': 'No lo había pensado así',
      },
    },
    soloTrigger: {
      text: '¿Por qué solía empezar?',
      help: 'Elige hasta dos de los que aparecían con más frecuencia.',
      options: {
        Money: 'Dinero',
        'Time, and who did what': 'Tiempo y quién hacía qué',
        'Feeling unheard or dismissed': 'Sentirme no escuchado o descartado',
        'Family, or people outside it': 'Familia o personas ajenas',
        'Something small that was not really the thing':
          'Algo pequeño que en realidad no era el fondo',
      },
    },
    soloRepair: {
      text: 'Cuando pasaba la discusión, ¿cómo solía terminar?',
      options: {
        'It got talked through properly': 'Se hablaba bien a fondo',
        'Someone apologised and it moved on':
          'Alguien se disculpaba y seguíamos',
        'It faded out, unresolved': 'Se desvanecía sin resolverse',
        'It was never mentioned again': 'No se volvía a mencionar nunca',
        'It sat there for days': 'Se quedaba flotando durante días',
      },
    },
    soloStrength: {
      text: '¿Qué hiciste bien, incluso entonces?',
      help: 'Esta es la parte que vale la pena conservar.',
      options: {
        'Stayed kind when it was hard': 'Seguí siendo amable cuando costaba',
        'Was honest, even when it cost me': 'Fui honesto, incluso cuando dolía',
        'Kept showing up': 'Seguí estando presente',
        'Knew when to give space': 'Supe cuándo dar espacio',
        'I could not say yet': 'Todavía no sabría decirlo',
      },
    },
    soloGoal: {
      text: '¿Qué te gustaría que fuera distinto la próxima vez?',
      options: {
        'Say what I mean, earlier': 'Decir lo que siento más temprano',
        'Stay steady when it gets heated':
          'Mantenerme estable cuando sube la tensión',
        'Notice a pattern before it repeats':
          'Notar un patrón antes de que se repita',
        'Understand myself and what I need':
          'Entenderme mejor y saber qué necesito',
        'Prepare myself for a healthier future relationship':
          'Prepararme para una relación futura más sana',
      },
    },
  },
  profiles: {
    interrupt: {
      label: 'Reacción rápida en el calor del momento',
      secondarySummary:
        'Respuestas rápidas o defensivas antes de que la emoción tenga un instante para asentarse.',
      looksLike:
        'Cuando sube la tensión, el impulso es responder al instante: explicar tu lado, defenderte o resolverlo enseguida mientras las emociones siguen altas.',
      triggers:
        'Sentirte criticado, malinterpretado o apurado cuando la paciencia y la energía ya están bajas.',
      conversationImpact:
        'Incluso un punto totalmente válido llega más duro de lo esperado, llevando la charla al tono en lugar del tema real.',
      weeklyAdjustment:
        'La próxima vez que notes subir el pulso, espera diez segundos y di lo que buscas: "Quiero escucharte bien, dame un minuto para serenarme."',
      pathHeadline: 'Respondes rápido y lo pagas después',
      pathBody:
        'La brecha entre sentir algo y decirlo es donde ocurre la mayor parte del daño. KooS empieza ahí: una pausa breve, dos preguntas y lo que realmente querías decir.',
      soloHeadline: 'La brecha entre sentirlo y decirlo',
      soloBody:
        'Esa brecha fue donde ocurrió gran parte del desgaste, y es lo más práctico de cambiar antes de una próxima relación. KooS empieza ahí: una pausa breve y dos preguntas claras.',
      pathDoes:
        'Te detiene en los diez segundos antes de decir algo que no puedes retirar.',
      pathGives: [
        'Una pausa justo cuando sientes que sube',
        'Dos preguntas que te acercan a lo que realmente quieres decir',
        'La frase que querías decir, lista con calma',
      ],
    },
    beforeYouSend: {
      label: 'Tensión trasladada a mensajes escritos',
      secondarySummary:
        'Escribir mensajes urgentes o filosos a distancia, cuando el tono es más fácil de malinterpretar.',
      looksLike:
        'Los momentos difíciles suelen darse por mensaje o a distancia, donde una respuesta apresurada sale antes de suavizar el borde más duro.',
      triggers:
        'Respuestas cortas, largos silencios o intentar resolver un malentendido emocional por texto en medio de un día ocupado.',
      conversationImpact:
        'Las palabras escritas pierden calidez y expresión facial, por lo que un mensaje pensado para aclarar puede leerse como acusación.',
      weeklyAdjustment:
        'Antes de enviar un texto difícil esta semana, déjalo cinco minutos en borradores y pregúntate qué quieres que sienta la otra persona al leer la primera frase.',
      pathHeadline: 'El mensaje que estás por enviar es el que conviene mirar',
      pathBody:
        'Las palabras escritas golpean más fuerte que las habladas y se quedan en la pantalla. KooS lo lee contigo primero.',
      soloHeadline: 'El mensaje que estás por enviar es el que conviene mirar',
      soloBody:
        'Las palabras escritas pesan más y permanecen visibles. KooS te ayuda a revisarlo contigo antes de enviarlo.',
      pathDoes:
        'Lee el mensaje contigo antes de salir, mientras todavía puedes ajustarlo.',
      pathGives: [
        'Cómo podría percibirse al leerlo',
        'Lo que dice sin que quisieras decirlo',
        'El mismo punto, sin la parte que hiere',
      ],
    },
    twoTruths: {
      label: 'Apartarte o sentirte no escuchado',
      secondarySummary:
        'Quedarte en silencio para cuidar la paz mientras el malestar no dicho queda en el aire.',
      looksLike:
        'Cuando un desacuerdo se siente pesado o desigual, el instinto es dar un paso atrás, callar o dejar pasar el tema sin nombrar lo que dolió.',
      triggers:
        'Sentirte descartado, interrumpido o convencido de que hablar solo hará la discusión más grande.',
      conversationImpact:
        'Apartarte protege la calma a corto plazo, pero deja dos versiones distintas sin resolver entre ambos.',
      weeklyAdjustment:
        'Una vez esta semana, di una frase tranquila antes de retirarte: "Empiezo a cerrarme porque me siento no escuchado, y quiero retomar esto cuando respiremos un momento."',
      pathHeadline: 'Los dos tienen parte de razón',
      pathBody:
        'La mayoría de las discusiones son dos personas razonables describiendo mitades distintas de lo mismo. KooS te ayuda a sostener ambas miradas a la vez.',
      soloHeadline: 'Quedarse en silencio también es una postura',
      soloBody:
        'Retirarse se siente como evitar una pelea, pero suele leerse como marcharse. KooS te ayuda a decir lo que es cierto para ti mientras aún hay conversación.',
      pathDoes:
        'Separa lo que realmente ocurrió de lo que concluiste sobre ello.',
      pathGives: [
        'Tu versión, escrita con claridad',
        'Su posible perspectiva, tomada en serio',
        'La parte en la que ambos ya coinciden',
      ],
    },
    playbook: {
      label: 'El mismo desacuerdo con distinta ropa',
      secondarySummary:
        'Ciclos conocidos que reaparecen alrededor de pequeños roces cotidianos.',
      looksLike:
        'Temas distintos en la superficie vuelven al mismo callejón sin salida, cargando el peso de momentos pasados sin resolver.',
      triggers:
        'Roces diarios sobre tiempo, prioridades o pequeños fallos que despiertan un patrón que ya conoces.',
      conversationImpact:
        'Resulta fácil reaccionar a la historia del bucle en lugar de a lo que ocurre frente a ti hoy.',
      weeklyAdjustment:
        'La próxima vez que reconozcas el guion conocido, nómbralo en voz alta: "Creo que estamos entrando en el mismo círculo otra vez. ¿Podemos pausar y probar algo pequeño distinto?"',
      pathHeadline: 'Es la misma discusión con otra ropa',
      pathBody:
        'Un patrón que puedes nombrar es un patrón que puedes interrumpir. KooS recuerda lo que vuelve y lo que funcionó la última vez.',
      soloHeadline: 'Te acompañó hasta aquí, y vale la pena saberlo',
      soloBody:
        'Un patrón que aparece con más de una persona es lo más útil que puedes notar antes de la próxima etapa. Lo que puedes nombrar lo puedes interrumpir.',
      pathDoes:
        'Lleva el registro de la discusión que se repite y de qué ayudó la última vez.',
      pathGives: [
        'El patrón nombrado para verlo venir',
        'Qué funcionó la última vez y qué lo empeoró',
        'Un aviso tranquilo cuando empieza otra vez',
      ],
    },
  },
}

const PT_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Seu padrão',
    privacyNote: 'Cerca de dois minutos. Privado, sem conta.',
    stepCounter: '{current} de {total}',
    multiHint: 'Escolha até {max}.',
    multiCounter: '{count} de {max} escolhidas',
    continueLabel: 'Continuar',
    backLabel: 'Voltar',
    skipLabel: 'Pular esta',
    retakeLabel: 'Começar de novo',
    mirrorEyebrow: 'Espelho do seu padrão',
    mirrorHeadlinePartnered: 'Este é o padrão para o qual suas respostas apontam',
    mirrorHeadlineSolo: 'Um padrão que vale nomear antes de levar adiante',
    primaryPatternLabel: 'Padrão principal',
    secondaryTendencyLabel: 'Tendência secundária',
    whatThisLooksLike: 'Como isso costuma aparecer',
    commonTriggers: 'Gatilhos comuns',
    conversationImpact: 'Como pode afetar as conversas',
    weeklyAdjustment: 'Um ajuste prático para testar esta semana',
    strengthEyebrow: 'O que você já traz',
    whyYouGotThisHeading: 'Por que você recebeu esta reflexão',
    transparencyHeading: 'Como ler isto',
    confidenceNote:
      'Padrões mudam com o estresse, o contexto e com quem você está. Esta reflexão é um ponto de partida baseado nas suas respostas, não diagnóstico nem terapia.',
    coOccurringNote:
      'Como você escolheu mais de uma reação ou gatilho, esta reflexão mantém ambas as tendências lado a lado sem forçar um único rótulo.',
    refinePrompt: 'Outro ângulo faz mais sentido agora?',
    refineApplied: 'Visão ajustada',
    accuracyHeading: 'Quão próximo isso parece?',
    accuracyOptions: {
      yes: 'Muito próximo',
      partly: 'Em parte',
      notReally: 'Não muito',
    },
    accuracyThanks: 'Obrigado. Isso ajuda a tornar estas reflexões mais claras.',
    nextStepEyebrow: 'Ponto de partida sugerido no KooS',
    nextStepIntro:
      'Se decidir levar esta reflexão para o KooS depois, esta é a parte pensada para o padrão que você descreveu.',
    nextStepBulletsHeading: 'O que isso entrega',
    savePatternEyebrow: 'Quando quiser',
    savePatternHeadline: 'Salve este padrão e leve para o KooS',
    savePatternBody:
      'Sua reflexão continua gratuita aqui sem conta. Crie uma conta apenas se quiser guardar este ponto de partida e continuar no KooS.',
    savePatternBodyLink: 'Crie uma conta',
    savePatternCta: 'Salvar meu padrão no KooS',
    savePatternReassurance:
      'Grátis para começar. Privado para você. Suas respostas nunca são compartilhadas.',
    stayHereNote: 'Ou continue aqui trabalhando na reflexão privada acima.',
    resultLensLabel: 'Que parte do teu resultado ler',
    resultTabPattern: 'O teu padrão',
    resultTabHelps: 'O que ajuda',
    resultHandoverCta: 'Ver o que mais ajudaria →',
    safety: {
      firstEyebrow: 'Verificação de limites e segurança',
      firstHeading: 'Sua segurança e estabilidade vêm primeiro',
      firstBody:
        'Exercícios de comunicação focados em suavizar mensagens ou baixar a tensão não são feitos para situações com ameaças, intimidação, coerção ou medo de discordar. Você nunca deveria precisar encolher seus limites para manter outra pessoa calma.',
      firstBullets: [
        'Apoio gratuito e confidencial está disponível agora sem criar conta nem informar dados pessoais aqui.',
        'Nada do que você marcou nesta verificação de segurança é salvo ou enviado.',
      ],
      openResourcesCta: 'Abrir recursos gratuitos de segurança',
      returnExerciseCta: 'Voltar ao exercício de reflexão',
      wellbeingEyebrow: 'Pausa gentil de bem-estar',
      wellbeingHeadingSolo: 'Parece que conflitos passados deixaram um peso real',
      wellbeingHeadingPartnered:
        'Parece que ultimamente tudo tem parecido pesado e sem solução',
      wellbeingBody:
        'Antes de tentar um exercício de comunicação, veja o que realmente apoiaria você agora. Quando a tensão dura dias sem solução, o primeiro passo costuma ser firmeza pessoal e limites claros, não polir mensagens.',
      startBoundariesCta: 'Começar pelos limites pessoais',
      continueReflectionCta: 'Continuar minha reflexão',
      freeResourcesCta: 'Recursos gratuitos de segurança',
      quickCheckSolo:
        'Verificação rápida de segurança: você está lidando agora com ameaças, intimidação ou sensação de insegurança?',
      quickCheckPartnered:
        'Verificação rápida de segurança: você às vezes se sente inseguro, ameaçado ou com medo de discordar?',
      quickCheckPrivacy:
        'Privado nesta aba. Esta escolha nunca é salva nem enviada.',
      safeToReflectCta: 'Sinto-me seguro para refletir',
      unsureUnsafeCta: 'Não tenho certeza ou às vezes inseguro',
    },
    exercise: {
      eyebrow: 'Experimente uma pequena reflexão primeiro',
      privacyBadge: 'Sem conta · Nunca salvo',
      boundariesTitle: 'Verificação de limites pessoais e calma',
      boundariesSubtitle:
        'Comece clareando o que parece estável e respeitoso para você, sem pressão para suavizar nada.',
      soloTitle: 'Reflexão sobre padrões passados',
      soloSubtitle:
        'Uma reflexão privada de dois minutos para nomear um ciclo passado com clareza, no seu ritmo.',
      partneredTitle: 'Antes de responder',
      partneredSubtitle:
        'Experimente uma reflexão calma agora, privada nesta aba, antes de decidir salvar seu padrão.',
      matchedPrefix: 'De acordo com sua preferência:',
      matchedSuffix: 'Você pode trocar de formato quando quiser abaixo.',
      formatAriaLabel: 'Formato de reflexão',
      styles: {
        questions: {
          shortLabel: 'Perguntas curtas',
          description: 'Três perguntas calmas para desembaraçar o que houve antes de agir.',
        },
        steps: {
          shortLabel: 'Passos claros',
          description: 'Uma sequência simples de três passos para marcar no seu ritmo.',
        },
        conversation: {
          shortLabel: 'Diálogo guiado',
          description: 'Uma reflexão curta em três turnos que fica apenas nesta aba.',
        },
        practical: {
          shortLabel: 'Ideias práticas',
          description: 'Frases de baixa pressão e opções concretas com explicação clara.',
        },
      },
      combineAnswersCta: 'Juntar estas três respostas',
      privateSummaryHeading: 'Seu resumo privado de reflexão',
      clearNotesCta: 'Limpar notas locais',
      stepsHint: 'Marque cada passo ao ler',
      stepsProgress: '{done} de {total} feitos',
      stepsDoneNote:
        'Essa é toda a sequência de pausa. Mesmo repetir apenas o passo um esta semana já muda o próximo momento.',
      conversationStep: 'Passo {current} de 3',
      conversationPlaceholder: 'Ou escreva uma linha curta com suas palavras...',
      conversationContinue: 'Continuar',
      conversationSummaryHeading: 'O que você acabou de clarear',
      conversationTryAnother: 'Testar outra situação',
      practicalWhyPrefix: 'Por que funciona:',
      practicalChosen: 'Escolhida para esta semana',
      practicalPick: 'Escolher para testar',
      practicalNote:
        'Mantenha essa única frase por perto nesta semana. Pequenas mudanças repetíveis funcionam melhor do que grandes promessas.',
      messageCheckOpen:
        'Tem uma mensagem em mente? Veja em privado como ela pode soar',
      messageCheckHide: 'Ocultar verificação privada de mensagem',
      messageCheckPrivacy: 'Fica apenas nesta aba. Nada é enviado ou salvo.',
      messageDraftLabel: 'Rascunho de frase (opcional)',
      messageDraftPlaceholder: 'Escreva a mensagem que pensa em enviar...',
      messageNeedLabel:
        'O que você realmente quer que a outra pessoa entenda já na primeira linha?',
      messageNeedPlaceholder:
        'Por exemplo: Eu me importo, e antes me senti ignorado.',
      messagePauseHeading: 'Pausa rápida antes de enviar:',
      messagePauseItems: [
        '1. A primeira linha diz o ponto real com clareza sem adivinhar intenções?',
        '2. Protege seu próprio limite sem atacar nem se encolher?',
        '3. Soaria melhor dito com calma depois em vez de por mensagem?',
      ],
      earlySignalsEyebrow: 'Verificação de sinais iniciais (opcional)',
      earlySignalsHint:
        'Marque qualquer sinal que queira perceber mais cedo no futuro.',
      earlySignals: [
        'Percebo que me encolho ou edito pensamentos sinceros para evitar explosões.',
        'Pequenos desacordos ficam sem menção depois e sem reparo real.',
        'Continuo me explicando com cuidado e ainda saio sentindo que não fui ouvido.',
      ],
    },
    refinementLabels: {
      default: 'Manter reflexão original',
      quiet_distance: 'Mais sobre me afastar ou silenciar',
      fast_escalation: 'Mais sobre a rapidez com que esquenta',
      timing_overwhelm: 'Mais sobre cansaço, momento ou mensagens',
      repeating_loop: 'Mais sobre o mesmo ciclo voltando',
    },
  },
  questions: {
    status: {
      text: 'Onde você está agora?',
      options: {
        'Dating someone': 'Namorando alguém',
        'In a committed relationship': 'Em um relacionamento sério',
        'Married or engaged': 'Casado ou noivo',
        'Single at the moment': 'Solteiro no momento',
        'Separated or divorced': 'Separado ou divorciado',
      },
    },
    state: {
      text: 'Como isso tem parecido no momento?',
      options: {
        'Good, most of the time': 'Bom, na maior parte do tempo',
        'Good, with some hard patches': 'Bom, com fases difíceis',
        'A real mix': 'Uma mistura real',
        'Harder than it has been': 'Mais difícil do que já foi',
        'I would rather not say': 'Prefiro não dizer',
      },
    },
    escalates: {
      text: 'Quando há um desacordo, com que frequência ele acaba sendo sobre algo pior do que aquilo com que começou?',
      help: 'Esta é a pergunta que faremos de novo depois, para você ver a mudança.',
      options: {
        'Almost always': 'Quase sempre',
        Often: 'Com frequência',
        Sometimes: 'Às vezes',
        Rarely: 'Raramente',
        'Almost never': 'Quase nunca',
      },
    },
    reaction: {
      text: 'Na hora, o que você costuma fazer?',
      help: 'Escolha até duas se sua reação muda conforme o momento.',
      options: {
        'Answer straight away, sometimes heated':
          'Responder na hora, às vezes no calor',
        'Explain myself, or defend my side': 'Me explicar ou defender meu lado',
        'Go quiet, or walk away': 'Ficar em silêncio ou sair de perto',
        'Try to fix it right there': 'Tentar resolver naquela mesma hora',
        'Take time before I say anything': 'Dar um tempo antes de dizer algo',
      },
    },
    trigger: {
      text: 'Por que isso costuma começar?',
      help: 'Escolha até dois temas que mais aparecem.',
      options: {
        Money: 'Dinheiro',
        'Time, chores, who does what': 'Tempo, tarefas, quem faz o quê',
        'Feeling unheard or dismissed': 'Sentir que não fui ouvido ou fui descartado',
        'Family, or people outside the two of you':
          'Família ou pessoas fora do casal',
        'Something small that was not really the thing':
          'Algo pequeno que não era o real motivo',
      },
    },
    timing: {
      text: 'Quando isso tende a dar errado?',
      options: {
        'Late at night': 'Tarde da noite',
        'Over text, while we are apart': 'Por mensagem, enquanto estamos longe',
        'In the rush of the morning': 'Na correria da manhã',
        'When one of us is already stretched thin':
          'Quando um de nós já está esgotado',
        'There is no pattern I can see': 'Não vejo um padrão claro',
      },
    },
    repair: {
      text: 'Depois que passa, o que costuma acontecer?',
      help: 'Como um desacordo termina importa mais do que o volume.',
      options: {
        'We talk it through properly': 'Conversamos direito sobre isso',
        'One of us apologises and we move on':
          'Um pede desculpas e seguimos em frente',
        'It fades out without being resolved': 'Vai sumindo sem ser resolvido',
        'It is never mentioned again': 'Nunca mais é mencionado',
        'It stays in the air for days': 'Fica no ar por dias',
      },
    },
    challenge: {
      text: 'O que é mais difícil para você?',
      options: {
        'Saying what I actually mean': 'Dizer o que realmente quero dizer',
        'Staying steady when it gets heated': 'Manter a firmeza quando esquenta',
        'Understanding where they are coming from':
          'Entender de onde a outra pessoa vem',
        'Stopping a disagreement escalating': 'Impedir que o desacordo cresça',
        'The same thing happening again and again':
          'A mesma coisa acontecer de novo e de novo',
      },
    },
    goal: {
      text: 'Se uma coisa mudasse, qual seria?',
      options: {
        'We talk more openly': 'Conversarmos mais abertamente',
        'We argue without it turning into a wound':
          'Discordarmos sem virar ferida',
        'We feel close again': 'Nos sentirmos próximos de novo',
        'I understand myself better': 'Me entender melhor',
        'We break the pattern we keep repeating':
          'Quebrarmos o padrão que repetimos',
      },
    },
    strength: {
      text: 'O que você já faz que ajuda a lidar com momentos difíceis?',
      help: 'Mesmo um pequeno hábito pessoal conta.',
      options: {
        'I care deeply about making things right':
          'Me importo muito em fazer dar certo',
        'I am willing to look at my own part':
          'Aceito olhar para a minha própria parte',
        'I can usually steady myself once I have space':
          'Costumo me acalmar quando tenho espaço',
        'I try to be honest about what I feel':
          'Tento ser sincero sobre o que sinto',
        'Not sure right now': 'Não tenho certeza agora',
      },
    },
    when: {
      text: 'Quando você gostaria do KooS por perto?',
      help: 'Escolha até três.',
      options: {
        'When I am upset and need to settle':
          'Quando estou chateado e preciso acalmar',
        'Before a conversation I am dreading':
          'Antes de uma conversa que estou temendo',
        'Before I send a message I might regret':
          'Antes de enviar uma mensagem de que posso me arrepender',
        'After an argument, to work out what happened':
          'Depois de uma briga, para entender o que houve',
        'When I notice the same problem returning':
          'Quando percebo o mesmo problema voltando',
      },
    },
    guide: {
      text: 'Como o KooS deveria falar com você?',
      options: {
        'Short questions that make me think':
          'Perguntas curtas que me façam pensar',
        'Clear steps to follow': 'Passos claros para seguir',
        'A conversation, where I explain the situation':
          'Uma conversa em que eu explico a situação',
        'Practical suggestions I can use straight away':
          'Sugestões práticas para usar na hora',
      },
    },
    soloLooking: {
      text: 'Olhando para trás, o que aparecia mais?',
      help: 'Escolha até dois se mais de um tema apareceu.',
      options: {
        'Not being able to talk about the hard things':
          'Não conseguir falar sobre o que era difícil',
        'Trust, once it was damaged': 'Confiança, depois de abalada',
        'The same argument, over and over': 'A mesma briga repetida',
        'Drifting apart without a row': 'Afastamento sem briga aberta',
        'I could not say what I actually needed':
          'Não conseguir dizer o que eu precisava',
      },
    },
    soloReaction: {
      text: 'Quando ficava difícil, o que você costumava fazer?',
      help: 'Escolha até duas se mudava conforme o momento.',
      options: {
        'Answered straight away, sometimes heated':
          'Respondia na hora, às vezes no calor',
        'Explained myself, or defended my side':
          'Me explicava ou defendia meu lado',
        'Went quiet, or walked away': 'Ficava em silêncio ou me afastava',
        'Tried to fix it right there': 'Tentava resolver na hora',
        'Took time before I said anything': 'Dava um tempo antes de falar',
      },
    },
    soloPattern: {
      text: 'Algo disso já apareceu com mais de uma pessoa?',
      help: 'Uma resposta sincera ajuda mais do que uma lisonjeira.',
      options: {
        'Yes, more than once': 'Sim, mais de uma vez',
        'Once or twice': 'Uma ou duas vezes',
        'Not that I have noticed': 'Não que eu tenha notado',
        'I have not thought about it that way': 'Não tinha pensado assim',
      },
    },
    soloTrigger: {
      text: 'Por que costumava começar?',
      help: 'Escolha até dois temas mais frequentes.',
      options: {
        Money: 'Dinheiro',
        'Time, and who did what': 'Tempo e quem fazia o quê',
        'Feeling unheard or dismissed': 'Sentir que não era ouvido',
        'Family, or people outside it': 'Família ou pessoas de fora',
        'Something small that was not really the thing':
          'Algo pequeno que não era o real motivo',
      },
    },
    soloRepair: {
      text: 'Depois que uma discussão passava, como costumava terminar?',
      options: {
        'It got talked through properly': 'Era conversado com calma',
        'Someone apologised and it moved on':
          'Alguém pedia desculpas e seguia em frente',
        'It faded out, unresolved': 'Sumia sem solução',
        'It was never mentioned again': 'Nunca mais era mencionado',
        'It sat there for days': 'Ficava pesado por dias',
      },
    },
    soloStrength: {
      text: 'O que você fez bem, mesmo assim?',
      help: 'Essa é a parte que vale guardar.',
      options: {
        'Stayed kind when it was hard': 'Mantive gentileza quando era difícil',
        'Was honest, even when it cost me': 'Fui honesto mesmo custando caro',
        'Kept showing up': 'Continuei presente',
        'Knew when to give space': 'Soube dar espaço',
        'I could not say yet': 'Ainda não saberia dizer',
      },
    },
    soloGoal: {
      text: 'O que você gostaria que fosse diferente na próxima vez?',
      options: {
        'Say what I mean, earlier': 'Dizer o que quero mais cedo',
        'Stay steady when it gets heated': 'Manter firmeza quando esquentar',
        'Notice a pattern before it repeats':
          'Perceber um padrão antes que se repita',
        'Understand myself and what I need':
          'Entender melhor a mim e o que preciso',
        'Prepare myself for a healthier future relationship':
          'Me preparar para uma relação futura mais saudável',
      },
    },
  },
  profiles: {
    interrupt: {
      label: 'Reação rápida no calor do momento',
      secondarySummary:
        'Respostas rápidas ou defensivas antes de o sentimento assentar.',
      looksLike:
        'Quando a tensão sobe, o impulso é responder imediatamente: explicar seu lado, rebater ou tentar resolver tudo enquanto as emoções ainda estão altas.',
      triggers:
        'Sentir-se criticado, mal interpretado ou apressado quando a energia já está curta.',
      conversationImpact:
        'Mesmo um ponto justo chega mais duro do que a intenção, desviando a conversa para o tom.',
      weeklyAdjustment:
        'Da próxima vez que o pulso subir, aguarde dez segundos e diga: "Quero ouvir você direito, me dá um minuto para me acalmar."',
      pathHeadline: 'Você responde rápido e paga o preço depois',
      pathBody:
        'O espaço entre sentir e dizer é onde mora a maior parte do desgaste. O KooS começa ali: uma pausa curta e duas perguntas claras.',
      soloHeadline: 'O espaço entre sentir e dizer',
      soloBody:
        'Esse espaço foi onde grande parte do desgaste aconteceu, e é o ajuste mais prático antes da próxima relação.',
      pathDoes:
        'Segura você nos dez segundos antes de dizer algo que não pode desfazer.',
      pathGives: [
        'Uma pausa na hora em que sobe a tensão',
        'Duas perguntas até o que você realmente quer dizer',
        'A frase certa, pronta com calma',
      ],
    },
    beforeYouSend: {
      label: 'Tensão levada para mensagens escritas',
      secondarySummary:
        'Escrever mensagens urgentes ou duras à distância, quando o tom se perde.',
      looksLike:
        'Momentos difíceis acontecem por texto ou à distância, quando uma resposta apressada sai antes de perder o corte mais duro.',
      triggers:
        'Respostas curtas, silêncios longos ou tentar resolver algo delicado por texto no meio de um dia corrido.',
      conversationImpact:
        'Palavras escritas tiram o calor da voz e ficam paradas na tela por horas.',
      weeklyAdjustment:
        'Antes de enviar um texto difícil esta semana, deixe cinco minutos no rascunho e pergunte o que deseja que a pessoa sinta na primeira linha.',
      pathHeadline: 'A mensagem que você vai enviar é a que vale olhar',
      pathBody:
        'Palavras escritas pesam mais do que faladas e permanecem ali. O KooS lê com você antes.',
      soloHeadline: 'A mensagem que você vai enviar é a que vale olhar',
      soloBody:
        'Palavras escritas pesam mais e ficam na tela. O KooS revisa o tom com você antes de enviar.',
      pathDoes: 'Lê a mensagem com você antes de ir, enquanto ainda pode mudar.',
      pathGives: [
        'Como ela provavelmente vai soar para quem lê',
        'O que diz sem você querer dizer',
        'O mesmo ponto, sem a parte que fere',
      ],
    },
    twoTruths: {
      label: 'Recuar ou sentir que não foi ouvido',
      secondarySummary:
        'Silenciar para preservar a paz enquanto a mágoa fica no ar.',
      looksLike:
        'Quando um desacordo parece pesado ou desigual, o instinto é recuar, guardar o que doeu ou deixar o assunto sumir.',
      triggers:
        'Sentir-se descartado, interrompido ou certo de que falar só aumentará a briga.',
      conversationImpact:
        'Recuar traz calma curta, mas deixa duas versões diferentes sem solução entre vocês.',
      weeklyAdjustment:
        'Uma vez esta semana, diga antes de recuar: "Estou me fechando porque me sinto sem voz, mas quero voltar a isso depois de respirarmos."',
      pathHeadline: 'Os dois têm razão em algo',
      pathBody:
        'Muitas discussões são duas pessoas razoáveis descrevendo metades diferentes. O KooS ajuda a segurar os dois lados ao mesmo tempo.',
      soloHeadline: 'Ficar em silêncio também é uma posição',
      soloBody:
        'Afastar-se parece evitar briga, mas costuma parecer abandono. O KooS ajuda a dizer sua verdade enquanto ainda há conversa.',
      pathDoes: 'Separa o que realmente aconteceu do que você concluiu disso.',
      pathGives: [
        'Seu lado colocado com clareza',
        'O outro lado considerado com seriedade',
        'O ponto em que ambos já concordam',
      ],
    },
    playbook: {
      label: 'O mesmo desacordo com outra roupa',
      secondarySummary:
        'Ciclos conhecidos voltando em pequenos atritos do dia a dia.',
      looksLike:
        'Assuntos diferentes na superfície voltam ao mesmo beco sem saída, carregando o peso de momentos antigos.',
      triggers:
        'Pequenos atritos de tempo, prioridades ou falhas que repetem uma história já conhecida.',
      conversationImpact:
        'Fica fácil reagir ao histórico inteiro em vez do que está acontecendo agora.',
      weeklyAdjustment:
        'Quando reconhecer o roteiro começando, diga em voz alta: "Acho que estamos entrando no mesmo círculo de novo. Podemos pausar e tentar diferente?"',
      pathHeadline: 'É a mesma discussão com outra roupa',
      pathBody:
        'Um padrão que você nomeia é um padrão que você pode interromper. O KooS guarda o que se repete e o que ajudou da última vez.',
      soloHeadline: 'Isso acompanhou você, e vale saber',
      soloBody:
        'Um padrão que surge com mais de uma pessoa é o aprendizado mais útil para a próxima etapa.',
      pathDoes:
        'Registra a discussão que sempre volta e o que realmente ajudou da última vez.',
      pathGives: [
        'O padrão nomeado para ver chegando',
        'O que funcionou antes e o que piorou',
        'Um aviso calmo quando recomeça',
      ],
    },
  },
}

const ET_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Sinu muster',
    privacyNote: 'Umbes kaks minutit. Privaatne, kontot pole vaja.',
    stepCounter: '{current} / {total}',
    multiHint: 'Vali kuni {max}.',
    multiCounter: '{count} / {max} valitud',
    continueLabel: 'Edasi',
    backLabel: 'Tagasi',
    skipLabel: 'Jäta vahele',
    retakeLabel: 'Alusta uuesti',
    mirrorEyebrow: 'Sinu mustripeegel',
    mirrorHeadlinePartnered: 'Siin on muster, millele sinu vastused viitavad',
    mirrorHeadlineSolo: 'Muster, mida tasub enne edasi liikumist nimetada',
    primaryPatternLabel: 'Peamine muster',
    secondaryTendencyLabel: 'Kõrvalkalduvus',
    whatThisLooksLike: 'Kuidas see tavaliselt välja näeb',
    commonTriggers: 'Sagedased käivitajad',
    conversationImpact: 'Kuidas see võib vestlusi mõjutada',
    weeklyAdjustment: 'Üks praktiline muudatus selleks nädalaks',
    strengthEyebrow: 'Mida sa juba hästi teed',
    whyYouGotThisHeading: 'Miks sa selle peegelduse said',
    transparencyHeading: 'Kuidas seda lugeda',
    confidenceNote:
      'Mustrid muutuvad stressi, olukorra ja inimesega. See peegeldus on lähtekoht sinu vastuste põhjal, mitte diagnoos ega teraapia.',
    coOccurringNote:
      'Kuna valisid rohkem kui ühe reaktsiooni või käivitaja, hoiab see peegeldus mõlemat kõrvuti ega suru sind ühe sildi alla.',
    refinePrompt: 'Kas mõni teine vaatenurk sobib praegu paremini?',
    refineApplied: 'Vaade kohandatud',
    accuracyHeading: 'Kui täpselt see sobib?',
    accuracyOptions: {
      yes: 'Väga täpselt',
      partly: 'Osaliselt',
      notReally: 'Mitte eriti',
    },
    accuracyThanks: 'Aitäh. See aitab muuta peegeldusi selgemaks.',
    nextStepEyebrow: 'Soovitatud alguspunkt KooSis',
    nextStepIntro:
      'Kui otsustad hiljem selle peegelduse KooSi kaasa võtta, on see osa loodud just kirjeldatud mustri jaoks.',
    nextStepBulletsHeading: 'Mida see annab',
    savePatternEyebrow: 'Kui oled valmis',
    savePatternHeadline: 'Salvesta see muster ja võta KooSi kaasa',
    savePatternBody:
      'Sinu peegeldust saab siin tasuta lugeda ilma kontota. Loo konto ainult siis, kui soovid selle lähtekoha salvestada ja KooSis jätkata.',
    savePatternBodyLink: 'Loo konto',
    savePatternCta: 'Salvesta minu muster KooSis',
    savePatternReassurance:
      'Alustamine tasuta. Privaatne sulle. Sinu vastuseid ei jagata kellegagi.',
    stayHereNote: 'Või jää siia ja jätka ülaloleva privaatse harjutusega.',
    resultLensLabel: 'Millist osa tulemusest lugeda',
    resultTabPattern: 'Sinu muster',
    resultTabHelps: 'Mis aitab',
    resultHandoverCta: 'Vaata, mis aitaks kõige rohkem →',
    safety: {
      firstEyebrow: 'Piiride ja turvalisuse kontroll',
      firstHeading: 'Sinu turvalisus ja rahu on esikohal',
      firstBody:
        'Suhtlusharjutused, mis keskenduvad sõnumite pehmendamisele või pinge alandamisele, ei ole mõeldud olukordadeks, kus esineb ähvardusi, hirmutamist, sundi või hirmu eriarvamuse ees. Sind ei tohi kunagi paluda oma piire vähendada teise inimese rahustamiseks.',
      firstBullets: [
        'Tasuta ja konfidentsiaalne abi on kättesaadav kohe, ilma kontot loomata ja isikuandmeid jagamata.',
        'Mitte midagi selles turvakontrollis valitut ei salvestata ega saadeta kuhugi.',
      ],
      openResourcesCta: 'Ava tasuta turvaabi',
      returnExerciseCta: 'Tagasi harjutuse juurde',
      wellbeingEyebrow: 'Rahulik heaolukontroll',
      wellbeingHeadingSolo: 'Tundub, et varasemad konfliktid jätsid tõelise raskuse',
      wellbeingHeadingPartnered:
        'Tundub, et viimasel ajal on olukord olnud raske ja lahendamata',
      wellbeingBody:
        'Enne suhtlusharjutuse proovimist mõtle, mis sind praegu päriselt toetaks. Kui pinge püsib päevi lahendamata, on õige esimene samm sageli isiklik tasakaal ja selged piirid, mitte sõnumi lihvimine.',
      startBoundariesCta: 'Alusta isiklikest piiridest',
      continueReflectionCta: 'Jätka minu peegeldusega',
      freeResourcesCta: 'Tasuta turvaabi',
      quickCheckSolo:
        'Kiire turvakontroll: kas puutud praegu kokku ähvarduste, hirmutamise või ebaturvalisusega?',
      quickCheckPartnered:
        'Kiire turvakontroll: kas tunned end kunagi ebaturvaliselt, ohustatuna või kardad eriarvamust öelda?',
      quickCheckPrivacy:
        'Privaatne ainult selles brauserikaardis. Valikut ei salvestata ega saadeta.',
      safeToReflectCta: 'Tunnen end turvaliselt',
      unsureUnsafeCta: 'Pole kindel või vahel ebaturvaline',
    },
    exercise: {
      eyebrow: 'Proovi kõigepealt üht väikest harjutust',
      privacyBadge: 'Kontota · Ei salvestata',
      boundariesTitle: 'Isiklike piiride ja tasakaalu kontroll',
      boundariesSubtitle:
        'Alusta selgusest selle kohta, mis tundub sulle rahulik ja lugupidav, ilma surveta olukorda siluda.',
      soloTitle: 'Varasema mustri peegeldus',
      soloSubtitle:
        'Kaheminutiline privaatne harjutus ühe varasema tsükli selgeks nimetamiseks sinu tempos.',
      partneredTitle: 'Enne vastamist',
      partneredSubtitle:
        'Proovi kohe üht rahulikku harjutust privaatselt selles vahekaardis enne otsustamist.',
      matchedPrefix: 'Vastab sinu eelistusele:',
      matchedSuffix: 'Saad formaati igal ajal allpool vahetada.',
      formatAriaLabel: 'Harjutuse formaat',
      styles: {
        questions: {
          shortLabel: 'Lühikesed küsimused',
          description: 'Kolm rahulikku küsimust olukorra lahtiharutamiseks enne tegutsemist.',
        },
        steps: {
          shortLabel: 'Selged sammud',
          description: 'Lihtne kolmesammuline järjestus sinu enda tempos.',
        },
        conversation: {
          shortLabel: 'Juhitud arutelu',
          description: 'Lühike kolme sammuga arutelu, mis jääb ainult sellesse vahekaarti.',
        },
        practical: {
          shortLabel: 'Praktilised ideed',
          description: 'Rahulikud sõnastused ja konkreetsed valikud selge põhjendusega.',
        },
      },
      combineAnswersCta: 'Too need kolm vastust kokku',
      privateSummaryHeading: 'Sinu privaatne kokkuvõte',
      clearNotesCta: 'Kustuta kohalikud märkmed',
      stepsHint: 'Märgi iga samm läbi lugedes',
      stepsProgress: '{done} / {total} tehtud',
      stepsDoneNote:
        'See on kogu pausijärjestus. Juba esimese sammu kordamine sel nädalal muudab järgmise olukorra kulgu.',
      conversationStep: 'Samm {current} / 3',
      conversationPlaceholder: 'Või kirjuta lühike rida oma sõnadega...',
      conversationContinue: 'Edasi',
      conversationSummaryHeading: 'Mida sa just selgemaks said',
      conversationTryAnother: 'Proovi teist olukorda',
      practicalWhyPrefix: 'Miks see töötab:',
      practicalChosen: 'Valitud selleks nädalaks',
      practicalPick: 'Vali proovimiseks',
      practicalNote:
        'Hoia see üks sõnastus sel nädalal käepärast. Väikesed korratavad nihked jäävad paremini püsima.',
      messageCheckOpen:
        'Kas sul on mõttes üks sõnum? Vaata privaatselt, kuidas see võib mõjuda',
      messageCheckHide: 'Peida privaatne sõnumikontroll',
      messageCheckPrivacy: 'Jääb ainult sellesse vahekaarti. Midagi ei saadeta ega salvestata.',
      messageDraftLabel: 'Sõnumi mustand (valikuline)',
      messageDraftPlaceholder: 'Kirjuta sõnum, mida mõtled saata...',
      messageNeedLabel:
        'Mida sa tegelikult tahad, et teine inimene esimesest lausest mõistaks?',
      messageNeedPlaceholder:
        'Näiteks: Sa oled mulle tähtis ja tundsin end enne kuulmata jäetuna.',
      messagePauseHeading: 'Kiire paus enne saatmist:',
      messagePauseItems: [
        '1. Kas esimene lause ütleb sinu tegeliku mõtte ilma teise kavatsusi oletamata?',
        '2. Kas see kaitseb sinu piiri ilma ründamata ja ennast pisendamata?',
        '3. Kas see jõuaks rahulikumalt kohale hiljem suuliselt kui sõnumina?',
      ],
      earlySignalsEyebrow: 'Varajaste märkide kontroll (valikuline)',
      earlySignalsHint:
        'Märgi signaalid, mida tahad tulevikus varem tähele panna.',
      earlySignals: [
        'Märkan, et pisendan või toimetan ausaid mõtteid plahvatuse vältimiseks.',
        'Väikesed lahkarvamused jäävad hiljem mainimata ja tegeliku paranduseta.',
        'Selgitan end hoolikalt, kuid lahkun ikkagi tundega, et mind ei kuuldud.',
      ],
    },
    refinementLabels: {
      default: 'Hoia algne peegeldus',
      quiet_distance: 'Rohkem tagasitõmbumisest või vaikimisest',
      fast_escalation: 'Rohkem sellest, kui kiiresti pinge tõuseb',
      timing_overwhelm: 'Rohkem väsimusest, ajastusest või sõnumitest',
      repeating_loop: 'Rohkem korduvast ringist',
    },
  },
  questions: {
    status: {
      text: 'Kus sa praegu oled?',
      options: {
        'Dating someone': 'Käin kellegagi kohtamas',
        'In a committed relationship': 'Püsisuhtes',
        'Married or engaged': 'Abielus või kihlatud',
        'Single at the moment': 'Hetkel vallaline',
        'Separated or divorced': 'Lahus või lahutatud',
      },
    },
    state: {
      text: 'Kuidas see praegu tundub?',
      options: {
        'Good, most of the time': 'Enamasti hästi',
        'Good, with some hard patches': 'Hästi, mõne raskema kohaga',
        'A real mix': 'Tõeline segu',
        'Harder than it has been': 'Raskem kui varem',
        'I would rather not say': 'Ma ei tahaks öelda',
      },
    },
    escalates: {
      text: 'Kui tekib lahkarvamus, kui tihti muutub see millekski suuremaks kui asi, millest see algas?',
      help: 'Seda küsime sinult hiljem uuesti, et saaksid muutust märgata.',
      options: {
        'Almost always': 'Peaaegu alati',
        Often: 'Sageli',
        Sometimes: 'Vahel',
        Rarely: 'Harva',
        'Almost never': 'Peaaegu mitte kunagi',
      },
    },
    reaction: {
      text: 'Mida sa selles hetkes tavaliselt teed?',
      help: 'Vali kuni kaks, kui sinu reaktsioon sõltub hetkest.',
      options: {
        'Answer straight away, sometimes heated': 'Vastan kohe, vahel ägedalt',
        'Explain myself, or defend my side': 'Selgitan end või kaitsen oma poolt',
        'Go quiet, or walk away': 'Jään vaikseks või lähen eemale',
        'Try to fix it right there': 'Püüan selle kohe ära lahendada',
        'Take time before I say anything': 'Võtan aega enne kui midagi ütlen',
      },
    },
    trigger: {
      text: 'Millest see tavaliselt algab?',
      help: 'Vali kuni kaks kõige sagedasemat põhjust.',
      options: {
        Money: 'Raha',
        'Time, chores, who does what': 'Aeg, kodutööd, kes mida teeb',
        'Feeling unheard or dismissed': 'Tunne, et mind ei kuulata või pisendatakse',
        'Family, or people outside the two of you':
          'Pere või inimesed väljaspool teid kahte',
        'Something small that was not really the thing':
          'Midagi väikest, mis polnud tegelik põhjus',
      },
    },
    timing: {
      text: 'Millal see kipub viltu minema?',
      options: {
        'Late at night': 'Hilisõhtul',
        'Over text, while we are apart': 'Sõnumites, kui oleme eraldi',
        'In the rush of the morning': 'Hommikuses kiirustamises',
        'When one of us is already stretched thin':
          'Kui kumbki meist on juba kurnatud',
        'There is no pattern I can see': 'Ma ei näe kindlat mustrit',
      },
    },
    repair: {
      text: 'Kui torm on möödas, mis tavaliselt edasi saab?',
      help: 'See, kuidas lahkarvamus lõpeb, loeb rohkem kui selle valjus.',
      options: {
        'We talk it through properly': 'Räägime selle korralikult läbi',
        'One of us apologises and we move on':
          'Üks vabandab ja läheme edasi',
        'It fades out without being resolved': 'See vaibub lahenduseta',
        'It is never mentioned again': 'Sellest ei räägita enam kunagi',
        'It stays in the air for days': 'See jääb päevadeks õhku',
      },
    },
    challenge: {
      text: 'Mis on sinu jaoks kõige raskem?',
      options: {
        'Saying what I actually mean': 'Öelda seda, mida tegelikult mõtlen',
        'Staying steady when it gets heated': 'Jääda rahulikuks, kui läheb teravaks',
        'Understanding where they are coming from':
          'Mõista teise inimese vaatenurka',
        'Stopping a disagreement escalating':
          'Peatada lahkarvamuse paisumine',
        'The same thing happening again and again':
          'Sama asja kordumine ikka ja jälle',
      },
    },
    goal: {
      text: 'Kui üks asi muutuks, mis see oleks?',
      options: {
        'We talk more openly': 'Räägime avatumalt',
        'We argue without it turning into a wound':
          'Vaidleme nii, et see ei jää haavaks',
        'We feel close again': 'Tunneme end taas lähedasena',
        'I understand myself better': 'Mõistan ennast paremini',
        'We break the pattern we keep repeating':
          'Murrame korduva mustri',
      },
    },
    strength: {
      text: 'Mida sa juba teed, mis aitab sul rasketel hetkedel toime tulla?',
      help: 'Iga väike isiklik harjumus loeb.',
      options: {
        'I care deeply about making things right':
          'Mul on siiralt tahe asju korda teha',
        'I am willing to look at my own part':
          'Olen valmis nägema oma osa',
        'I can usually steady myself once I have space':
          'Rahunen tavaliselt, kui saan hingamisruumi',
        'I try to be honest about what I feel':
          'Püüan olla aus oma tunnete suhtes',
        'Not sure right now': 'Praegu ei ole kindel',
      },
    },
    when: {
      text: 'Millal sa tahaksid, et KooS oleks abiks?',
      help: 'Vali kuni kolm.',
      options: {
        'When I am upset and need to settle':
          'Kui olen ärritunud ja vajan rahunemist',
        'Before a conversation I am dreading':
          'Enne vestlust, mida pelgan',
        'Before I send a message I might regret':
          'Enne sõnumi saatmist, mida võin kahetseda',
        'After an argument, to work out what happened':
          'Pärast tüli, et mõista mis juhtus',
        'When I notice the same problem returning':
          'Kui märkan sama probleemi tagasitulekut',
      },
    },
    guide: {
      text: 'Kuidas peaks KooS sinuga rääkima?',
      options: {
        'Short questions that make me think':
          'Lühikesed küsimused, mis panevad mõtlema',
        'Clear steps to follow': 'Selged sammud, mida järgida',
        'A conversation, where I explain the situation':
          'Vestlus, kus selgitan olukorda',
        'Practical suggestions I can use straight away':
          'Praktilised soovitused, mida kohe kasutada',
      },
    },
    soloLooking: {
      text: 'Tagasi vaadates, mis kerkis esile kõige sagedamini?',
      help: 'Vali kuni kaks, kui kordus mitu teemat.',
      options: {
        'Not being able to talk about the hard things':
          'Ei saanud rääkida rasketest asjadest',
        'Trust, once it was damaged': 'Usaldus pärast selle rikkumist',
        'The same argument, over and over': 'Sama vaidlus ikka ja jälle',
        'Drifting apart without a row': 'Kaugenemine ilma suure tülita',
        'I could not say what I actually needed':
          'Ma ei osanud öelda, mida tegelikult vajasin',
      },
    },
    soloReaction: {
      text: 'Kui läks raskeks, mida sa tavaliselt tegid?',
      help: 'Vali kuni kaks, kui reaktsioon sõltus hetkest.',
      options: {
        'Answered straight away, sometimes heated':
          'Vastasin kohe, vahel ägedalt',
        'Explained myself, or defended my side':
          'Selgitasin end või kaitsesin oma poolt',
        'Went quiet, or walked away': 'Jäin vaikseks või läksin ära',
        'Tried to fix it right there': 'Püüdsin kohe ära lahendada',
        'Took time before I said anything': 'Võtsin aega enne rääkimist',
      },
    },
    soloPattern: {
      text: 'Kas midagi sellest on kordunud rohkem kui ühe inimesega?',
      help: 'Aus vastus on siin kasulikum kui meelitav.',
      options: {
        'Yes, more than once': 'Jah, rohkem kui korra',
        'Once or twice': 'Kord või kaks',
        'Not that I have noticed': 'Mitte et ma oleksin märganud',
        'I have not thought about it that way': 'Ma pole sellele nii mõelnud',
      },
    },
    soloTrigger: {
      text: 'Millest see tavaliselt algas?',
      help: 'Vali kuni kaks sagedasemat põhjust.',
      options: {
        Money: 'Raha',
        'Time, and who did what': 'Aeg ja kes mida tegi',
        'Feeling unheard or dismissed': 'Tunne, et mind ei kuulatud',
        'Family, or people outside it': 'Pere või teised inimesed',
        'Something small that was not really the thing':
          'Midagi väikest, mis polnud tegelik teema',
      },
    },
    soloRepair: {
      text: 'Kui tüli oli vaibunud, kuidas see tavaliselt lõppes?',
      options: {
        'It got talked through properly': 'See räägiti korralikult läbi',
        'Someone apologised and it moved on': 'Keegi vabandas ja mindi edasi',
        'It faded out, unresolved': 'See vaibus lahenduseta',
        'It was never mentioned again': 'Sellest ei räägitud enam kunagi',
        'It sat there for days': 'See püsis päevi õhus',
      },
    },
    soloStrength: {
      text: 'Mida sa tegid hästi isegi siis?',
      help: 'See on osa, mida tasub alles hoida.',
      options: {
        'Stayed kind when it was hard': 'Jäin heatahtlikuks ka raskel hetkel',
        'Was honest, even when it cost me': 'Olin aus, isegi kui see oli raske',
        'Kept showing up': 'Püsisin kohal',
        'Knew when to give space': 'Teadsin, millal ruumi anda',
        'I could not say yet': 'Ei oska veel öelda',
      },
    },
    soloGoal: {
      text: 'Mida sa tahaksid järgmisel korral teisiti teha?',
      options: {
        'Say what I mean, earlier': 'Öelda varem, mida mõtlen',
        'Stay steady when it gets heated': 'Jääda rahulikuks pingelisel hetkel',
        'Notice a pattern before it repeats':
          'Märgata mustrit enne kui see kordub',
        'Understand myself and what I need': 'Mõista ennast ja oma vajadusi',
        'Prepare myself for a healthier future relationship':
          'Valmistuda tervemaks tulevaseks suhteks',
      },
    },
  },
  profiles: {
    interrupt: {
      label: 'Kiire reaktsioon pingelisel hetkel',
      secondarySummary: 'Kiired või kaitsvad vastused enne, kui emotsioon jõuab rahuneda.',
      looksLike:
        'Pinge tõustes tekib tung kohe vastata: selgitada oma poolt, vastu vaielda või püüda olukord kohe lahendada.',
      triggers:
        'Kriitika, valestimõistmine või kiirustamine hetkel, kui jõuvarud on juba napid.',
      conversationImpact:
        'Ka õigustatud mõte jõuab kohale teravamalt kui mõeldud, viies vestluse toonile.',
      weeklyAdjustment:
        'Järgmisel korral, kui pulss tõuseb, pea kümme sekundit pausi ja ütle: "Tahan sind päriselt kuulata, anna mulle minut rahunemiseks."',
      pathHeadline: 'Vastad kiiresti ja maksad selle eest hiljem',
      pathBody:
        'Hetk tunde ja ütlemise vahel on koht, kus sünnib kõige rohkem kahju. KooS alustab sealt: lühike paus ja kaks küsimust.',
      soloHeadline: 'Hetk tunde ja ütlemise vahel',
      soloBody:
        'Just see vahe oli koht, kus tekkis enim kahju, ja seda on kõige praktilisem muuta enne järgmist suhet.',
      pathDoes: 'Püüab sind kinni neil kümnel sekundil enne pöördumatuid sõnu.',
      pathGives: [
        'Paus just siis, kui pinge tõuseb',
        'Kaks küsimust sinu tegeliku mõtteni',
        'Lause, mida päriselt mõtlesid, rahulikult valmis',
      ],
    },
    beforeYouSend: {
      label: 'Pinge, mis kandub kirjalikesse sõnumitesse',
      secondarySummary: 'Teravate või kiirustatud sõnumite kirjutamine eraldi olles.',
      looksLike:
        'Rasked hetked toimuvad sageli sõnumites, kus kiirustatud vastus läheb teele enne teravuse vaibumist.',
      triggers:
        'Lühikesed vastused, pikad vaikushetked või püüd lahendada tundlikku teemat tekstisõnumis.',
      conversationImpact:
        'Kirjas kaovad hääletoon ja näoilme, nii et selgitus võib mõjuda süüdistusena.',
      weeklyAdjustment:
        'Jäta keeruline sõnum sel nädalal viieks minutiks mustandisse ja küsi endalt, mida tahad, et teine esimesest lausest tunneks.',
      pathHeadline: 'Sõnum, mida hakkad saatma, väärib enne pilku',
      pathBody:
        'Kirjutatud sõnad tabavad valusamalt kui öeldud ja jäävad ekraanile püsima. KooS loeb selle sinuga enne läbi.',
      soloHeadline: 'Sõnum, mida hakkad saatma, väärib enne pilku',
      soloBody:
        'Kirjutatud sõnad püsivad ekraanil kauem kui tuju. KooS aitab sul tooni enne saatmist hinnata.',
      pathDoes: 'Loeb sõnumi sinuga läbi enne saatmist, kui saad seda veel muuta.',
      pathGives: [
        'Kuidas see lugedes tõenäoliselt mõjub',
        'Mida see ütleb sinu tahtmatult',
        'Sama mõte ilma haavava teravuseta',
      ],
    },
    twoTruths: {
      label: 'Tagasitõmbumine või kuulmata jäämine',
      secondarySummary: 'Vaikimine rahu hoidmiseks, samal ajal kui valu jääb õhku.',
      looksLike:
        'Kui lahkarvamus tundub raske või ühepoolne, tekib soov tagasi tõmbuda ja jätta haiget teinud asi ütlemata.',
      triggers:
        'Tunne, et sind pisendatakse või et rääkimine muudab olukorra ainult suuremaks tüliks.',
      conversationImpact:
        'Eemale astumine annab lühiajalise rahu, kuid jätab kaks eri lugu lahendamata.',
      weeklyAdjustment:
        'Ütle sel nädalal korra enne vaikimist: "Tunnen, et hakkan sulguma, sest ei tunne end kuulduna. Tahan selle juurde tagasi tulla pärast väikest pausi."',
      pathHeadline: 'Teil mõlemal on milleski õigus',
      pathBody:
        'Enamik vaidlusi on kaks mõistlikku inimest kirjeldamas sama hetke eri pooli. KooS aitab hoida mõlemat korraga.',
      soloHeadline: 'Vaikimine on samuti seisukoht',
      soloBody:
        'Eemaldumine tundub tüli vältimisena, kuid paistab sageli lahkumisena. KooS aitab öelda oma tõde enne, kui vestlus kaob.',
      pathDoes: 'Eraldab tegelikult juhtunu sellest, mida sa sellest järeldasid.',
      pathGives: [
        'Sinu pool selgelt sõnastatuna',
        'Teise poole võimalik vaatenurk',
        'Osa, milles te juba nõustute',
      ],
    },
    playbook: {
      label: 'Sama lahkarvamus uues kuues',
      secondarySummary: 'Tuttavad ringid, mis kerkivad esile väikestest igapäevastest hõõrdumistest.',
      looksLike:
        'Erinevad pealispindsed teemad viivad ikka sama ummikuni ja kannavad varasemate lahendamata hetkede raskust.',
      triggers:
        'Igapäevased hõõrdumised aja, prioriteetide või pisiasjade pärast, mis kajavad varasemat mustrit.',
      conversationImpact:
        'Lihtne on reageerida kogu ringi ajaloole selle asemel, mis praegu tegelikult toimub.',
      weeklyAdjustment:
        'Kui tunned tuttava stsenaariumi ära, ütle see valjult välja: "Ma arvan, et astume taas samasse ringi. Kas teeme väikese pausi?"',
      pathHeadline: 'See on sama vaidlus uues kuues',
      pathBody:
        'Mustrit, mida oskad nimetada, saad katkestada. KooS hoiab meeles, mis kordub ja mis eelmisel korral päriselt aitas.',
      soloHeadline: 'See tuli sinuga kaasa ja seda tasub teada',
      soloBody:
        'Muster, mis ilmneb rohkem kui ühe inimesega, on kõige kasulikum teadmine järgmise suhte jaoks.',
      pathDoes: 'Hoiab silma peal korduval vaidlusel ja sellel, mis selle varem lõpetas.',
      pathGives: [
        'Nimetatud muster, et näeksid seda tulemas',
        'Mis eelmisel korral töötas ja mis tegi hullemaks',
        'Vaikne meeldetuletus, kui see uuesti algab',
      ],
    },
  },
}

const IT_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Il tuo schema',
    privacyNote: 'Circa due minuti. Privato, senza account.',
    stepCounter: '{current} di {total}',
    multiHint: 'Scegli fino a {max}.',
    multiCounter: '{count} di {max} selezionate',
    continueLabel: 'Continua',
    backLabel: 'Indietro',
    skipLabel: 'Salta questa',
    retakeLabel: 'Ricomincia',
    mirrorEyebrow: 'Specchio del tuo schema',
    mirrorHeadlinePartnered: 'Ecco lo schema verso cui puntano le tue risposte',
    mirrorHeadlineSolo: 'Uno schema che vale la pena nominare prima di portarlo avanti',
    primaryPatternLabel: 'Schema principale',
    secondaryTendencyLabel: 'Tendenza secondaria',
    whatThisLooksLike: 'Come appare di solito',
    commonTriggers: 'Inneschi frequenti',
    conversationImpact: 'Come può influenzare la conversazione',
    weeklyAdjustment: 'Un piccolo aggiustamento da provare questa settimana',
    strengthEyebrow: 'Ciò che già porti con te',
    whyYouGotThisHeading: 'Perché hai ricevuto questa riflessione',
    transparencyHeading: 'Come leggerla',
    confidenceNote:
      'Gli schemi cambiano con lo stress, il contesto e la persona con cui sei. Questa riflessione è un punto di partenza dalle tue risposte, non una diagnosi né terapia.',
    coOccurringNote:
      'Poiché hai scelto più di una reazione o innesco, questa riflessione tiene insieme entrambe le tendenze senza forzare una sola etichetta.',
    refinePrompt: 'Un altro punto di vista calza meglio ora?',
    refineApplied: 'Vista adattata',
    accuracyHeading: 'Quanto ti rispecchia?',
    accuracyOptions: {
      yes: 'Molto vicino',
      partly: 'In parte',
      notReally: 'Non molto',
    },
    accuracyThanks: 'Grazie. Ci aiuta a rendere queste riflessioni più chiare.',
    nextStepEyebrow: 'Punto di partenza suggerito in KooS',
    nextStepIntro:
      'Se più avanti vorrai portare questa riflessione in KooS, questa è la parte pensata per lo schema che hai descritto.',
    nextStepBulletsHeading: 'Cosa ti offre',
    savePatternEyebrow: 'Quando vuoi',
    savePatternHeadline: 'Salva questo schema e portalo in KooS',
    savePatternBody:
      'Questa riflessione resta gratuita qui senza account. Crea un account solo se vuoi salvare questo punto di partenza e continuare in KooS.',
    savePatternBodyLink: 'Crea un account',
    savePatternCta: 'Salva il mio schema in KooS',
    savePatternReassurance:
      'Gratis per iniziare. Privato per te. Le tue risposte non vengono mai condivise.',
    stayHereNote: 'Oppure resta qui e prosegui la riflessione privata qui sopra.',
    resultLensLabel: 'Quale parte del risultato leggere',
    resultTabPattern: 'Il tuo schema',
    resultTabHelps: 'Cosa aiuta',
    resultHandoverCta: 'Scopri cosa aiuterebbe di più →',
    safety: {
      firstEyebrow: 'Verifica di confini e sicurezza',
      firstHeading: 'La tua sicurezza e stabilità vengono prima di tutto',
      firstBody:
        'Gli esercizi di comunicazione per ammorbidire i messaggi o calmare la tensione non sono pensati per situazioni con minacce, intimidazione, coercizione o paura di dissentire. Non dovresti mai restringere i tuoi confini per tenere calma un’altra persona.',
      firstBullets: [
        'Un supporto gratuito e riservato è disponibile ora senza creare un account né inserire dati personali qui.',
        'Nulla di ciò che selezioni in questa verifica di sicurezza viene salvato o inviato.',
      ],
      openResourcesCta: 'Apri risorse gratuite di sicurezza',
      returnExerciseCta: 'Torna all’esercizio di riflessione',
      wellbeingEyebrow: 'Controllo gentile di benessere',
      wellbeingHeadingSolo: 'Sembra che i conflitti passati abbiano lasciato un peso reale',
      wellbeingHeadingPartnered:
        'Sembra che ultimamente le cose siano pesanti e irrisolte',
      wellbeingBody:
        'Prima di provare un esercizio di comunicazione, verifica cosa ti sosterrebbe davvero ora. Quando la tensione resta sospesa per giorni, il primo passo è spesso stabilità personale e confini chiari, non rifinire un messaggio.',
      startBoundariesCta: 'Inizia dai confini personali',
      continueReflectionCta: 'Continua la mia riflessione',
      freeResourcesCta: 'Risorse gratuite di sicurezza',
      quickCheckSolo:
        'Verifica rapida di sicurezza: stai affrontando minacce, intimidazioni o ti senti insicuro adesso?',
      quickCheckPartnered:
        'Verifica rapida di sicurezza: ti capita di sentirti insicuro, minacciato o spaventato nel dissentire?',
      quickCheckPrivacy:
        'Privato in questa scheda. Questa scelta non viene mai salvata né inviata.',
      safeToReflectCta: 'Mi sento al sicuro per riflettere',
      unsureUnsafeCta: 'Non sono sicuro o a volte insicuro',
    },
    exercise: {
      eyebrow: 'Prova prima una breve riflessione',
      privacyBadge: 'Senza account · Mai salvato',
      boundariesTitle: 'Verifica di confini personali e stabilità',
      boundariesSubtitle:
        'Inizia chiarendo cosa senti rispettoso e stabile per te, senza alcuna pressione a smussare.',
      soloTitle: 'Riflessione sugli schemi passati',
      soloSubtitle:
        'Una riflessione privata di due minuti per nominare chiaramente un ciclo passato, al tuo ritmo.',
      partneredTitle: 'Prima di rispondere',
      partneredSubtitle:
        'Prova ora una riflessione calma, privata in questa scheda, prima di decidere se salvare il tuo schema.',
      matchedPrefix: 'In base alla tua scelta:',
      matchedSuffix: 'Puoi cambiare formato in qualsiasi momento qui sotto.',
      formatAriaLabel: 'Formato di riflessione',
      styles: {
        questions: {
          shortLabel: 'Domande brevi',
          description: 'Tre domande calme per sciogliere ciò che è successo prima di agire.',
        },
        steps: {
          shortLabel: 'Passi chiari',
          description: 'Una sequenza semplice in tre passi da seguire al tuo ritmo.',
        },
        conversation: {
          shortLabel: 'Scambio guidato',
          description: 'Una breve riflessione in tre turni che resta solo in questa scheda.',
        },
        practical: {
          shortLabel: 'Idee pratiche',
          description: 'Frasi senza pressione e opzioni concrete con una ragione chiara.',
        },
      },
      combineAnswersCta: 'Unisci queste tre risposte',
      privateSummaryHeading: 'Il tuo riepilogo privato',
      clearNotesCta: 'Cancella note locali',
      stepsHint: 'Tocca ogni passo mentre lo leggi',
      stepsProgress: '{done} di {total} completati',
      stepsDoneNote:
        'Questa è l’intera sequenza di pausa. Anche ripetere solo il passo uno questa settimana cambia il momento successivo.',
      conversationStep: 'Passo {current} di 3',
      conversationPlaceholder: 'Oppure scrivi una breve frase con parole tue...',
      conversationContinue: 'Continua',
      conversationSummaryHeading: 'Ciò che hai appena chiarito',
      conversationTryAnother: 'Prova un’altra situazione',
      practicalWhyPrefix: 'Perché funziona:',
      practicalChosen: 'Scelta per questa settimana',
      practicalPick: 'Scegli da provare',
      practicalNote:
        'Tieni a portata di mano questa singola frase questa settimana. Piccoli cambi ripetibili restano più delle grandi promesse.',
      messageCheckOpen:
        'Hai in mente un messaggio? Controlla in privato come potrebbe suonare',
      messageCheckHide: 'Nascondi controllo privato del messaggio',
      messageCheckPrivacy: 'Resta solo in questa scheda. Nulla viene inviato o salvato.',
      messageDraftLabel: 'Bozza della frase (opzionale)',
      messageDraftPlaceholder: 'Scrivi il messaggio che stai pensando di inviare...',
      messageNeedLabel:
        'Cosa vuoi davvero che l’altra persona capisca dalla prima riga?',
      messageNeedPlaceholder:
        'Ad esempio: Ci tengo, e prima non mi sono sentito ascoltato.',
      messagePauseHeading: 'Breve pausa prima di inviare:',
      messagePauseItems: [
        '1. La prima riga dice chiaramente il tuo punto senza leggere nel pensiero?',
        '2. Protegge il tuo confine senza attaccare né rimpicciolirti?',
        '3. Funzionerebbe meglio dirlo con calma a voce invece che per messaggio?',
      ],
      earlySignalsEyebrow: 'Segnali precoci (opzionale)',
      earlySignalsHint:
        'Seleziona i segnali che vuoi notare prima in futuro.',
      earlySignals: [
        'Mi accorgo di ridimensionare o censurare pensieri sinceri per evitare esplosioni.',
        'I piccoli disaccordi restano spesso non detti e senza vera riparazione.',
        'Continuo a spiegarmi con cura ma esco comunque sentendomi inascoltato.',
      ],
    },
    refinementLabels: {
      default: 'Mantieni la riflessione originale',
      quiet_distance: 'Più sul ritirarmi o restare in silenzio',
      fast_escalation: 'Più su quanto in fretta sale la tensione',
      timing_overwhelm: 'Più su stanchezza, tempismo o messaggi',
      repeating_loop: 'Più sullo stesso ciclo che ritorna',
    },
  },
  questions: {
    status: {
      text: 'Dove ti trovi in questo momento?',
      options: {
        'Dating someone': 'Sto frequentando qualcuno',
        'In a committed relationship': 'In una relazione stabile',
        'Married or engaged': 'Sposato o fidanzato ufficialmente',
        'Single at the moment': 'Single al momento',
        'Separated or divorced': 'Separato o divorziato',
      },
    },
    state: {
      text: 'Come ti sembra in questo periodo?',
      options: {
        'Good, most of the time': 'Bene, quasi sempre',
        'Good, with some hard patches': 'Bene, con qualche fase difficile',
        'A real mix': 'Un vero mix',
        'Harder than it has been': 'Più difficile del solito',
        'I would rather not say': 'Preferisco non dirlo',
      },
    },
    escalates: {
      text: 'Quando nasce un disaccordo, quanto spesso finisce per riguardare qualcosa di peggiore del punto di partenza?',
      help: 'Te la chiederemo di nuovo più avanti, così potrai vedere se cambia.',
      options: {
        'Almost always': 'Quasi sempre',
        Often: 'Spesso',
        Sometimes: 'A volte',
        Rarely: 'Raramente',
        'Almost never': 'Quasi mai',
      },
    },
    reaction: {
      text: 'Sul momento, cosa fai di solito?',
      help: 'Scegli fino a due risposte se cambia in base al momento.',
      options: {
        'Answer straight away, sometimes heated':
          'Rispondo subito, a volte con calore',
        'Explain myself, or defend my side': 'Mi spiego o difendo la mia parte',
        'Go quiet, or walk away': 'Resto in silenzio o mi allontano',
        'Try to fix it right there': 'Cerco di sistemarlo subito',
        'Take time before I say anything': 'Prendo tempo prima di parlare',
      },
    },
    trigger: {
      text: 'Da cosa inizia di solito?',
      help: 'Scegli fino a due temi più frequenti.',
      options: {
        Money: 'Soldi',
        'Time, chores, who does what': 'Tempo, faccende, chi fa cosa',
        'Feeling unheard or dismissed': 'Sentirmi inascoltato o liquidato',
        'Family, or people outside the two of you':
          'Famiglia o persone esterne a voi due',
        'Something small that was not really the thing':
          'Qualcosa di piccolo che non era il vero motivo',
      },
    },
    timing: {
      text: 'Quando tende ad andare storto?',
      options: {
        'Late at night': 'Tardi la sera',
        'Over text, while we are apart': 'Per messaggio, mentre siamo lontani',
        'In the rush of the morning': 'Nella fretta del mattino',
        'When one of us is already stretched thin':
          'Quando uno dei due è già stremato',
        'There is no pattern I can see': 'Non vedo uno schema chiaro',
      },
    },
    repair: {
      text: 'Quando è passato, cosa succede di solito?',
      help: 'Come finisce un disaccordo conta più di quanto è stato acceso.',
      options: {
        'We talk it through properly': 'Ne parliamo davvero fino in fondo',
        'One of us apologises and we move on':
          'Uno chiede scusa e andiamo avanti',
        'It fades out without being resolved': 'Svanisce senza risolversi',
        'It is never mentioned again': 'Non viene più nominato',
        'It stays in the air for days': 'Resta nell’aria per giorni',
      },
    },
    challenge: {
      text: 'Cosa è più difficile per te?',
      options: {
        'Saying what I actually mean': 'Dire ciò che intendo davvero',
        'Staying steady when it gets heated': 'Restare saldo quando si scalda',
        'Understanding where they are coming from':
          'Capire da dove viene l’altra persona',
        'Stopping a disagreement escalating':
          'Fermare l’escalation di un disaccordo',
        'The same thing happening again and again':
          'La stessa cosa che succede di continuo',
      },
    },
    goal: {
      text: 'Se cambiasse una sola cosa, quale sarebbe?',
      options: {
        'We talk more openly': 'Parlarci più apertamente',
        'We argue without it turning into a wound':
          'Discutere senza che diventi una ferita',
        'We feel close again': 'Sentirci di nuovo vicini',
        'I understand myself better': 'Capirmi meglio',
        'We break the pattern we keep repeating':
          'Spezzare lo schema che continuiamo a ripetere',
      },
    },
    strength: {
      text: 'Cosa fai già che ti aiuta a gestire i momenti difficili?',
      help: 'Conta anche una piccola abitudine personale.',
      options: {
        'I care deeply about making things right':
          'Ci tengo davvero a rimettere le cose a posto',
        'I am willing to look at my own part':
          'Sono disposto a guardare la mia parte',
        'I can usually steady myself once I have space':
          'Di solito mi calmo appena ho un po’ di spazio',
        'I try to be honest about what I feel':
          'Cerco di essere sincero su ciò che provo',
        'Not sure right now': 'Non sono sicuro ora',
      },
    },
    when: {
      text: 'Quando vorresti KooS accanto a te?',
      help: 'Scegli fino a tre.',
      options: {
        'When I am upset and need to settle':
          'Quando sono agitato e devo calmarmi',
        'Before a conversation I am dreading':
          'Prima di una conversazione che temo',
        'Before I send a message I might regret':
          'Prima di inviare un messaggio di cui potrei pentirmi',
        'After an argument, to work out what happened':
          'Dopo una discussione, per capire cos’è successo',
        'When I notice the same problem returning':
          'Quando noto che torna lo stesso problema',
      },
    },
    guide: {
      text: 'Come dovrebbe parlarti KooS?',
      options: {
        'Short questions that make me think':
          'Domande brevi che mi fanno riflettere',
        'Clear steps to follow': 'Passi chiari da seguire',
        'A conversation, where I explain the situation':
          'Una conversazione in cui spiego la situazione',
        'Practical suggestions I can use straight away':
          'Suggerimenti pratici da usare subito',
      },
    },
    soloLooking: {
      text: 'Guardando indietro, cosa tornava più spesso?',
      help: 'Scegli fino a due se ricorreva più di un tema.',
      options: {
        'Not being able to talk about the hard things':
          'Non riuscire a parlare delle cose difficili',
        'Trust, once it was damaged': 'La fiducia, una volta incrinata',
        'The same argument, over and over': 'La stessa discussione ripetuta',
        'Drifting apart without a row': 'Allontanarsi senza una lite',
        'I could not say what I actually needed':
          'Non riuscivo a dire ciò di cui avevo davvero bisogno',
      },
    },
    soloReaction: {
      text: 'Quando diventava difficile, cosa facevi di solito?',
      help: 'Scegli fino a due se cambiava in base al momento.',
      options: {
        'Answered straight away, sometimes heated':
          'Rispondevo subito, a volte con calore',
        'Explained myself, or defended my side':
          'Mi spiegavo o difendevo la mia parte',
        'Went quiet, or walked away': 'Restavo in silenzio o mi allontanavo',
        'Tried to fix it right there': 'Cercavo di sistemarlo subito',
        'Took time before I said anything': 'Prendevo tempo prima di parlare',
      },
    },
    soloPattern: {
      text: 'Qualcosa di tutto questo è comparso con più di una persona?',
      help: 'Una risposta sincera qui è più utile di una lusinghiera.',
      options: {
        'Yes, more than once': 'Sì, più di una volta',
        'Once or twice': 'Una o due volte',
        'Not that I have noticed': 'Non che io abbia notato',
        'I have not thought about it that way': 'Non ci avevo pensato così',
      },
    },
    soloTrigger: {
      text: 'Da cosa iniziava di solito?',
      help: 'Scegli fino a due temi più frequenti.',
      options: {
        Money: 'Soldi',
        'Time, and who did what': 'Tempo e chi faceva cosa',
        'Feeling unheard or dismissed': 'Sentirmi inascoltato o liquidato',
        'Family, or people outside it': 'Famiglia o persone esterne',
        'Something small that was not really the thing':
          'Qualcosa di piccolo che non era il vero motivo',
      },
    },
    soloRepair: {
      text: 'Quando una lite passava, come finiva di solito?',
      options: {
        'It got talked through properly': 'Se ne parlava con calma',
        'Someone apologised and it moved on':
          'Qualcuno chiedeva scusa e si andava avanti',
        'It faded out, unresolved': 'Svaniva senza risolversi',
        'It was never mentioned again': 'Non veniva più nominata',
        'It sat there for days': 'Restava nell’aria per giorni',
      },
    },
    soloStrength: {
      text: 'Cosa hai fatto bene, anche allora?',
      help: 'Questa è la parte che vale la pena tenere.',
      options: {
        'Stayed kind when it was hard': 'Sono rimasto gentile quando era dura',
        'Was honest, even when it cost me': 'Sono stato sincero anche se costava',
        'Kept showing up': 'Ho continuato a esserci',
        'Knew when to give space': 'Ho saputo dare spazio',
        'I could not say yet': 'Non saprei dirlo ancora',
      },
    },
    soloGoal: {
      text: 'Cosa vorresti che fosse diverso la prossima volta?',
      options: {
        'Say what I mean, earlier': 'Dire prima ciò che intendo',
        'Stay steady when it gets heated': 'Restare saldo quando si scalda',
        'Notice a pattern before it repeats':
          'Notare uno schema prima che si ripeta',
        'Understand myself and what I need': 'Capirmi meglio e sapere cosa mi serve',
        'Prepare myself for a healthier future relationship':
          'Prepararmi a una relazione futura più sana',
      },
    },
  },
  profiles: {
    interrupt: {
      label: 'Reazione rapida a caldo',
      secondarySummary:
        'Risposte rapide o difensive prima che l’emozione abbia il tempo di posarsi.',
      looksLike:
        'Quando sale la tensione, l’impulso è rispondere subito: spiegare la tua parte o risolvere all’istante mentre le emozioni sono ancora alte.',
      triggers:
        'Sentirti criticato, frainteso o messo di fretta quando le energie sono già basse.',
      conversationImpact:
        'Anche un punto giusto arriva più duro del previsto, spostando tutto sul tono.',
      weeklyAdjustment:
        'La prossima volta che il battito accelera, conta fino a dieci e dì: "Voglio ascoltarti bene, dammi un minuto per calmarmi."',
      pathHeadline: 'Rispondi in fretta e lo paghi dopo',
      pathBody:
        'Lo spazio tra sentire e dire è dove nasce gran parte del danno. KooS parte da lì: una pausa breve e due domande chiare.',
      soloHeadline: 'Lo spazio tra sentirlo e dirlo',
      soloBody:
        'Quello spazio è dove è nato gran parte del logorio, ed è la cosa più concreta da cambiare prima della prossima relazione.',
      pathDoes: 'Ti ferma nei dieci secondi prima di dire qualcosa che non puoi ritirare.',
      pathGives: [
        'Una pausa proprio quando sale la tensione',
        'Due domande per arrivare a ciò che intendi davvero',
        'La frase che volevi dire, pronta con calma',
      ],
    },
    beforeYouSend: {
      label: 'Tensione portata nei messaggi scritti',
      secondarySummary:
        'Scrivere messaggi urgenti o taglienti a distanza, quando il tono si perde.',
      looksLike:
        'I momenti difficili avvengono spesso per messaggio, dove una risposta affrettata parte prima che la punta più dura si ammorbidisca.',
      triggers:
        'Risposte brevi, lunghi silenzi o il tentativo di chiarire via testo durante una giornata piena.',
      conversationImpact:
        'Le parole scritte tolgono calore e voce, restando sullo schermo molto più a lungo del momento.',
      weeklyAdjustment:
        'Prima di inviare un testo difficile questa settimana, lascialo cinque minuti in bozza e chiediti cosa vuoi che senta l’altra persona alla prima riga.',
      pathHeadline: 'Il messaggio che stai per inviare è quello da guardare',
      pathBody:
        'Le parole scritte pesano più di quelle dette e restano lì. KooS lo legge prima con te.',
      soloHeadline: 'Il messaggio che stai per inviare è quello da guardare',
      soloBody:
        'Le parole scritte restano visibili a lungo. KooS ti aiuta a verificarne il tono prima dell’invio.',
      pathDoes: 'Legge il messaggio con te prima che parta, finché puoi cambiarlo.',
      pathGives: [
        'Come probabilmente verrà letto',
        'Cosa dice senza che tu volessi dirlo',
        'Lo stesso punto, senza la parte che ferisce',
      ],
    },
    twoTruths: {
      label: 'Ritirarsi o sentirsi inascoltati',
      secondarySummary:
        'Restare in silenzio per salvare la pace mentre il dolore non detto resta nell’aria.',
      looksLike:
        'Quando un disaccordo sembra pesante o sbilanciato, l’istinto è fare un passo indietro e lasciare cadere il tema senza dire cosa ha ferito.',
      triggers:
        'Sentirti liquidato, interrotto o convinto che parlare peggiorerà solo la lite.',
      conversationImpact:
        'Ritirarsi protegge la calma per un attimo, ma lascia due versioni diverse irrisolte.',
      weeklyAdjustment:
        'Una volta questa settimana, dì una frase calma prima di chiuderti: "Mi sto chiudendo perché non mi sento ascoltato, e voglio tornarci dopo un respiro."',
      pathHeadline: 'Avete entrambi ragione su qualcosa',
      pathBody:
        'Molte liti sono due persone ragionevoli che descrivono metà diverse. KooS aiuta a tenerle insieme.',
      soloHeadline: 'Anche restare in silenzio è una presa di posizione',
      soloBody:
        'Allontanarsi sembra evitare una lite, ma spesso sembra andarsene. KooS aiuta a dire ciò che è vero per te mentre c’è ancora dialogo.',
      pathDoes: 'Separa ciò che è accaduto davvero da ciò che ne hai dedotto.',
      pathGives: [
        'La tua parte scritta con chiarezza',
        'L’altra prospettiva presa sul serio',
        'La parte su cui siete già d’accordo',
      ],
    },
    playbook: {
      label: 'Lo stesso disaccordo in abiti nuovi',
      secondarySummary:
        'Cicli familiari che riaffiorano attorno a piccoli attriti quotidiani.',
      looksLike:
        'Temi diversi in superficie tornano allo stesso vicolo cieco, portando il peso di momenti passati irrisolti.',
      triggers:
        'Attriti quotidiani su tempo, priorità o piccoli passi falsi che richiamano uno schema noto.',
      conversationImpact:
        'Diventa facile reagire alla storia del ciclo anziché a ciò che accade oggi.',
      weeklyAdjustment:
        'Quando riconosci il copione familiare, nominalo ad alta voce: "Credo che stiamo entrando nello stesso cerchio. Possiamo fermarci un attimo?"',
      pathHeadline: 'È la stessa discussione con vestiti diversi',
      pathBody:
        'Uno schema che sai nominare è uno schema che puoi interrompere. KooS tiene traccia di ciò che torna e di cosa ha aiutato.',
      soloHeadline: 'Ti ha seguito fin qui, e vale la pena saperlo',
      soloBody:
        'Uno schema che compare con più di una persona è la chiave più utile per la prossima relazione.',
      pathDoes: 'Tiene traccia della discussione ricorrente e di ciò che l’ha sciolta.',
      pathGives: [
        'Lo schema nominato per riconoscerlo in anticipo',
        'Cosa ha funzionato l’ultima volta e cosa ha peggiorato',
        'Un richiamo calmo quando ricomincia',
      ],
    },
  },
}

const YO_QUIZ: QuizDictionary = {
  ui: {
    eyebrow: 'Àpẹẹrẹ ìwà rẹ',
    privacyNote: 'Nǹkan bí ìṣẹ́jú méjì. Àṣírí rẹ wà ní ààbò, kò nílò àkọọ́lẹ̀.',
    stepCounter: '{current} nínú {total}',
    multiHint: 'Yan tó {max}.',
    multiCounter: '{count} nínú {max} ni o ti yàn',
    continueLabel: 'Tẹ̀síwájú',
    backLabel: 'Padà',
    skipLabel: 'Fò èyí kọjá',
    retakeLabel: 'Bẹ̀rẹ̀ lẹ́ẹ̀kan sí i',
    mirrorEyebrow: 'Dígí àpẹẹrẹ ìwà rẹ',
    mirrorHeadlinePartnered: 'Èyí ni àpẹẹrẹ tí ìdáhùn rẹ tọ́ka sí',
    mirrorHeadlineSolo: 'Àpẹẹrẹ tó yẹ kí o mọ orúkọ rẹ̀ kí o tó lọ síwájú',
    primaryPatternLabel: 'Àpẹẹrẹ àkọ́kọ́',
    secondaryTendencyLabel: 'Ìtẹ̀sí kejì',
    whatThisLooksLike: 'Bí èyí ṣe máa ń rí',
    commonTriggers: 'Ohun tó máa ń fa ìṣòro',
    conversationImpact: 'Bí ó ṣe lè nípa lórí ìjíròrò',
    weeklyAdjustment: 'Àtúnṣe kékeré kan láti gbìyànjú lọ́sẹ̀ yìí',
    strengthEyebrow: 'Agbára tí o ti ní tẹ́lẹ̀',
    whyYouGotThisHeading: 'Ìdí tí o fi gba àyẹ̀wò yìí',
    transparencyHeading: 'Bí a ṣe ń ka èyí',
    confidenceNote:
      'Àpẹẹrẹ ìwà máa ń yí padà pẹ̀lú wahala, ipò, àti ẹni tí o wà pẹ̀lú. Àyẹ̀wò yìí jẹ́ ìbẹ̀rẹ̀ tó dá lórí ìdáhùn rẹ, kì í ṣe àyẹ̀wò ìṣègùn tàbí ìtọ́jú ọpọlọ.',
    coOccurringNote:
      'Nítorí pé o yan ju ìhùwàsí tàbí okùnfà kan lọ, àyẹ̀wò yìí gbé àwọn méjèèjì sí ẹ̀gbẹ́ ara wọn dípò kí ó fipá mú àmì kan ṣoṣo.',
    refinePrompt: 'Ṣé ojú ìwòye mìíràn bá ipò rẹ mu jù báyìí?',
    refineApplied: 'A ti ṣàtúnṣe ojú ìwòye',
    accuracyHeading: 'Báwo ni èyí ṣe bá rẹ mu tó?',
    accuracyOptions: {
      yes: 'Ó sún mọ́ púpọ̀',
      partly: 'Ní apá kan',
      notReally: 'Kò fi bẹ́ẹ̀ rí bẹ́ẹ̀',
    },
    accuracyThanks: 'O ṣeun. Èyí ń ràn wá lọ́wọ́ láti mú àyẹ̀wò yìí túbọ̀ yéni.',
    nextStepEyebrow: 'Ìbẹ̀rẹ̀ tí a dámọ̀ràn nínú KooS',
    nextStepIntro:
      'Tí o bá pinnu láti mú àyẹ̀wò yìí lọ sínú KooS lọ́jọ́ iwájú, apá yìí ni a ṣe fún àpẹẹrẹ tí o ṣàpèjúwe.',
    nextStepBulletsHeading: 'Ohun tí ó ń fún ọ',
    savePatternEyebrow: 'Nígbà tí o bá ṣetán',
    savePatternHeadline: 'Fi àpẹẹrẹ yìí pamọ́ kí o gbé e lọ sínú KooS',
    savePatternBody:
      'Àyẹ̀wò rẹ wà lọ́fẹ̀ẹ́ láti kà níbí láìní àkọọ́lẹ̀. Ṣẹ̀dá àkọọ́lẹ̀ nìkan tí o bá fẹ́ fi ìbẹ̀rẹ̀ yìí pamọ́ kí o tẹ̀síwájú nínú KooS.',
    savePatternBodyLink: 'Ṣẹ̀dá àkọọ́lẹ̀',
    savePatternCta: 'Fi àpẹẹrẹ mi pamọ́ sínú KooS',
    savePatternReassurance:
      'Ọ̀fẹ́ láti bẹ̀rẹ̀. Àṣírí rẹ nìkan. A kì í pín ìdáhùn rẹ pẹ̀lú ẹnikẹ́ni.',
    stayHereNote: 'Tàbí dúró níbí kí o tẹ̀síwájú pẹ̀lú àyẹ̀wò ìkọ̀kọ̀ lókè.',
    resultLensLabel: 'Apàkò ìpínsí re tí o fé ká',
    resultTabPattern: 'Àpèẹ̀rẹ̀ rẹ',
    resultTabHelps: 'Oun tí ó ṣeègbè',
    resultHandoverCta: 'Wo oun tí yóò ṣeègbè jùlọ →',
    safety: {
      firstEyebrow: 'Àyẹ̀wò ààlà àti ààbò',
      firstHeading: 'Ààbò àti ìfarabalẹ̀ rẹ ni àkọ́kọ́',
      firstBody:
        'Ìdánrawò ìbánisọ̀rọ̀ tó dojú kọ mímú ọ̀rọ̀ rọrùn tàbí dídín ìnira kù kì í ṣe fún ipò ìhalẹ̀, ìdẹ́rùbà, ìfipámúni, tàbí ìbẹ̀rù láti sọ èrò rẹ. Kò yẹ kí a bẹ̀ ọ́ láti dín ààlà rẹ kù kí ẹlòmíràn lè farabalẹ̀.',
      firstBullets: [
        'Ìrànlọ́wọ́ ọ̀fẹ́ àti ìkọ̀kọ̀ wà lọ́wọ́lọ́wọ́ báyìí láìṣẹ̀dá àkọọ́lẹ̀ tàbí pín àlàyé ara rẹ níbí.',
        'A kò fi ohunkóhun tí o tẹ̀ nínú àyẹ̀wò ààbò yìí pamọ́ tàbí ránṣẹ́ sí ibikíbi.',
      ],
      openResourcesCta: 'Ṣí àwọn orísun ààbò ọ̀fẹ́',
      returnExerciseCta: 'Padà sí ìdánrawò àyẹ̀wò',
      wellbeingEyebrow: 'Àyẹ̀wò ìlera pẹ̀lẹ́pẹ̀lẹ́',
      wellbeingHeadingSolo: 'Ó dà bí ẹni pé èdèkòyédè àtẹ̀yìnwá fi ẹrù gidi sílẹ̀',
      wellbeingHeadingPartnered:
        'Ó dà bí ẹni pé nǹkan ti nira tí kò sì yanjú lẹ́nu àìpẹ́ yìí',
      wellbeingBody:
        'Kí o tó gbìyànjú ìdánrawò ìbánisọ̀rọ̀, wo ohun tí yóò tì ọ́ lẹ́yìn gidi báyìí. Nígbà tí ìnira bá pẹ́ lọ́jọ́ púpọ̀ láìyanjú, ìgbésẹ̀ àkọ́kọ́ sábà máa ń jẹ́ ìdúróṣinṣin ara rẹ àti ààlà tó ṣe kedere.',
      startBoundariesCta: 'Bẹ̀rẹ̀ pẹ̀lú ààlà ara rẹ',
      continueReflectionCta: 'Tẹ̀síwájú sí àyẹ̀wò mi',
      freeResourcesCta: 'Àwọn orísun ààbò ọ̀fẹ́',
      quickCheckSolo:
        'Àyẹ̀wò ààbò kíákíá: ṣé o ń dojú kọ ìhalẹ̀, ìdẹ́rùbà, tàbí àìsí ààbò lọ́wọ́lọ́wọ́?',
      quickCheckPartnered:
        'Àyẹ̀wò ààbò kíákíá: ṣé o máa ń nímọ̀lára àìsí ààbò, ìhalẹ̀, tàbí ìbẹ̀rù láti tako?',
      quickCheckPrivacy:
        'Àṣírí nínú taabu aṣàwárí yìí nìkan. A kì í fi ìyàn yìí pamọ́ tàbí ránṣẹ́.',
      safeToReflectCta: 'Mo wà ní ààbò láti ṣe àyẹ̀wò',
      unsureUnsafeCta: 'Mi ò dájú tàbí nígbà míì kò sí ààbò',
    },
    exercise: {
      eyebrow: 'Gbìyànjú ìrònú kékeré kan kọ́kọ́',
      privacyBadge: 'Kò nílò àkọọ́lẹ̀ · A kì í fi pamọ́',
      boundariesTitle: 'Àyẹ̀wò ààlà ara ẹni àti ìdúróṣinṣin',
      boundariesSubtitle:
        'Bẹ̀rẹ̀ nípa mímọ ohun tó dúró ṣinṣin tí ó sì bọ̀wọ̀ fún ọ, láìsí ìfipámúni láti tún nǹkan ṣe.',
      soloTitle: 'Àyẹ̀wò Àpẹẹrẹ Àtẹ̀yìnwá',
      soloSubtitle:
        'Àyẹ̀wò ìkọ̀kọ̀ ìṣẹ́jú méjì láti dárúkọ ìyípo àtẹ̀yìnwá kan kedere ní ìrọ̀rùn rẹ.',
      partneredTitle: 'Kí O Tó Dáhùn',
      partneredSubtitle:
        'Gbìyànjú ìrònú pẹ̀lẹ́ kan báyìí, ní ìkọ̀kọ̀ nínú taabu yìí, kí o tó pinnu bóyá láti fi àpẹẹrẹ rẹ pamọ́.',
      matchedPrefix: 'Bá ìfẹ́ rẹ mu:',
      matchedSuffix: 'O lè yí ọ̀nà padà nígbàkígbà nísàlẹ̀.',
      formatAriaLabel: 'Ọ̀nà àyẹ̀wò',
      styles: {
        questions: {
          shortLabel: 'Ìbéèrè kúkúrú',
          description: 'Ìbéèrè mẹ́ta pẹ̀lẹ́ láti tú ohun tó ṣẹlẹ̀ ká kí o tó gbé ìgbésẹ̀.',
        },
        steps: {
          shortLabel: 'Ìgbésẹ̀ tó ṣe kedere',
          description: 'Ìtẹ̀léra ìgbésẹ̀ mẹ́ta rọrùn tí o lè tẹ̀síwájú ní ìrọ̀rùn rẹ.',
        },
        conversation: {
          shortLabel: 'Ìjíròrò ìtọ́sọ́nà',
          description: 'Ìrònú ìgbésẹ̀ mẹ́ta kúkúrú tí ó dúró nínú taabu yìí nìkan.',
        },
        practical: {
          shortLabel: 'Ìmọ̀ràn tí ó wúlò',
          description: 'Àwọn gbólóhùn rọrùn àti àṣàyàn gidi pẹ̀lú ìdí tó ṣe kedere.',
        },
      },
      combineAnswersCta: 'Darapọ̀ àwọn ìdáhùn mẹ́ta yìí',
      privateSummaryHeading: 'Àkópọ̀ ìrònú ìkọ̀kọ̀ rẹ',
      clearNotesCta: 'Pa àkọsílẹ̀ ìbí rẹ́',
      stepsHint: 'Tẹ ìgbésẹ̀ kọ̀ọ̀kan bí o ṣe ń kà á',
      stepsProgress: '{done} nínú {total} ti parí',
      stepsDoneNote:
        'Ìyẹn ni gbogbo ìtẹ̀léra ìdúró náà. Kódà ṣíṣe ìgbésẹ̀ àkọ́kọ́ lẹ́ẹ̀kan lọ́sẹ̀ yìí yóò yí bí àkókò tó kàn ṣe máa rí padà.',
      conversationStep: 'Ìgbésẹ̀ {current} nínú 3',
      conversationPlaceholder: 'Tàbí kọ ìlà kúkúrú kan ní ọ̀rọ̀ ara rẹ...',
      conversationContinue: 'Tẹ̀síwájú',
      conversationSummaryHeading: 'Ohun tí o ṣẹ̀ṣẹ̀ mú ṣe kedere',
      conversationTryAnother: 'Gbìyànjú ipò mìíràn',
      practicalWhyPrefix: 'Ìdí tí èyí fi ń ṣiṣẹ́:',
      practicalChosen: 'Ti yàn fún ọ̀sẹ̀ yìí',
      practicalPick: 'Yan èyí láti gbìyànjú',
      practicalNote:
        'Fi gbólóhùn kan ṣoṣo yẹn sí tòsí lọ́sẹ̀ yìí. Àyípadà kékeré tí a lè tún ṣe sábà máa ń pẹ́ jù.',
      messageCheckOpen:
        'Ṣé o ní ìránṣẹ́ kan lọ́kàn? Ṣàyẹ̀wò ní ìkọ̀kọ̀ bí ó ṣe lè dé ọ̀dọ̀ wọn',
      messageCheckHide: 'Fi àyẹ̀wò ìránṣẹ́ ìkọ̀kọ̀ pamọ́',
      messageCheckPrivacy: 'Dúró nínú taabu yìí nìkan. A kò rán ohunkóhun síta.',
      messageDraftLabel: 'Àkọsílẹ̀ gbólóhùn (àṣàyàn)',
      messageDraftPlaceholder: 'Kọ ìránṣẹ́ tí o ń rò láti rán...',
      messageNeedLabel:
        'Kí ni o fẹ́ gidi kí ẹni kejì yé láti ìlà àkọ́kọ́?',
      messageNeedPlaceholder:
        'Fún àpẹẹrẹ: Mo bìkítà, mo sì rò pé a kò gbọ́ mi lẹ́ẹ̀kan.',
      messagePauseHeading: 'Àyẹ̀wò ìdúró kíákíá kí o tó rán:',
      messagePauseItems: [
        '1. Ṣé ìlà àkọ́kọ́ sọ kókó rẹ kedere láìro ohun tí wọ́n ń rò?',
        '2. Ṣé ó dáàbò bo ààlà rẹ láìkọlù tàbí dín ara rẹ kù?',
        '3. Ṣé yóò dára jù láti sọ ọ́ lẹ́nu pẹ̀lẹ́ lẹ́yìn náà dípò ìránṣẹ́?',
      ],
      earlySignalsEyebrow: 'Àyẹ̀wò àmì ìbẹ̀rẹ̀ (àṣàyàn)',
      earlySignalsHint:
        'Tẹ àmì èyíkéyìí tí o fẹ́ kíyè sí tẹ́lẹ̀ ní ìbáṣepọ̀ ọjọ́ iwájú.',
      earlySignals: [
        'Mo máa ń kíyè sí ara mi tí mo ń dín òótọ́ mi kù kí ìjà má bàa bẹ́.',
        'Èdèkòyédè kékeré máa ń kọjá láìsọ̀rọ̀ nípa rẹ̀ àti láìtúnṣe gidi.',
        'Mo ń ṣàlàyé ara mi dáadáa ṣùgbọ́n mo ṣì ń rò pé a kò gbọ́ mi.',
      ],
    },
    refinementLabels: {
      default: 'Pa àyẹ̀wò àkọ́kọ́ mọ́',
      quiet_distance: 'Síi nípa dídákẹ́ tàbí fífà sẹ́yìn',
      fast_escalation: 'Síi nípa bí nǹkan ṣe ń gbóná kíákíá',
      timing_overwhelm: 'Síi nípa àárẹ̀, àkókò, tàbí ìránṣẹ́',
      repeating_loop: 'Síi nípa ìyípo kan náà tó ń padà wá',
    },
  },
  questions: {
    status: {
      text: 'Níbo ni o wà lọ́wọ́lọ́wọ́?',
      options: {
        'Dating someone': 'Mo ń bá ẹnìkan rìn',
        'In a committed relationship': 'Nínú ìbáṣepọ̀ tó dúró ṣinṣin',
        'Married or engaged': 'Mo ti ṣègbéyàwó tàbí ṣe ìfẹ́sọ́nà',
        'Single at the moment': 'Mo wà ní ìdádúró lọ́wọ́lọ́wọ́',
        'Separated or divorced': 'A ti pínyà tàbí kọ ara wa sílẹ̀',
      },
    },
    state: {
      text: 'Báwo ni ó ṣe ń rí lọ́wọ́lọ́wọ́?',
      options: {
        'Good, most of the time': 'Ó dára ní ọ̀pọ̀ ìgbà',
        'Good, with some hard patches': 'Ó dára, pẹ̀lú àwọn àkókò líle díẹ̀',
        'A real mix': 'Àdàpọ̀ gidi',
        'Harder than it has been': 'Ó le ju bí ó ti rí lọ',
        'I would rather not say': 'Mi ò fẹ́ sọ',
      },
    },
    escalates: {
      text: 'Nígbà tí èdèkòyédè bá ṣẹlẹ̀, ìgbà mélòó ni ó máa ń di ohun tó burú ju ohun tó bẹ̀rẹ̀ rẹ̀ lọ?',
      help: 'Èyí ni ìbéèrè tí a ó tún bi ọ́ lẹ́yìn náà kí o lè rí ìyípadà.',
      options: {
        'Almost always': 'Ó fẹ́rẹ̀ jẹ́ gbogbo ìgbà',
        Often: 'Lọ́pọ̀ ìgbà',
        Sometimes: 'Nígbà míì',
        Rarely: 'Ṣọ̀wọ́n',
        'Almost never': 'Ó fẹ́rẹ̀ má ṣẹlẹ̀ rí',
      },
    },
    reaction: {
      text: 'Ní àkókò náà, kí ni o sábà máa ń ṣe?',
      help: 'Yan tó méjì tí ìhùwàsí rẹ bá máa ń yí padà.',
      options: {
        'Answer straight away, sometimes heated':
          'Mo máa ń dáhùn lẹ́sẹ̀kẹsẹ̀, nígbà míì pẹ̀lú ìbínú',
        'Explain myself, or defend my side':
          'Mo máa ń ṣàlàyé ara mi tàbí gbèjà apá mi',
        'Go quiet, or walk away': 'Mo máa ń dákẹ́ tàbí kúrò níbẹ̀',
        'Try to fix it right there': 'Mo máa ń gbìyànjú láti yanjú rẹ̀ níbẹ̀',
        'Take time before I say anything': 'Mo máa ń gba àkókò kí n tó sọ̀rọ̀',
      },
    },
    trigger: {
      text: 'Kí ni ó sábà máa ń bẹ̀rẹ̀ rẹ̀?',
      help: 'Yan tó méjì tó sábà máa ń ṣẹlẹ̀ jù.',
      options: {
        Money: 'Owó',
        'Time, chores, who does what': 'Àkókò, iṣẹ́ ilé, ẹni tó ń ṣe kí ni',
        'Feeling unheard or dismissed': 'Ríro pé a kò gbọ́ mi tàbí a kọ̀ mi sílẹ̀',
        'Family, or people outside the two of you':
          'Ẹbí tàbí àwọn ènìyàn lóde yín méjèèjì',
        'Something small that was not really the thing':
          'Nǹkan kékeré tí kì í ṣe kókó gidi',
      },
    },
    timing: {
      text: 'Ìgbà wo ni ó sábà máa ń darú?',
      options: {
        'Late at night': 'Ní òru',
        'Over text, while we are apart':
          'Nípasẹ̀ ìránṣẹ́ nígbà tí a bá jìnnà síra',
        'In the rush of the morning': 'Nínú ìkánjú òwúrọ̀',
        'When one of us is already stretched thin':
          'Nígbà tí ẹnìkan nínú wa ti rẹ̀ tán',
        'There is no pattern I can see': 'Mi ò rí àpẹẹrẹ kankan',
      },
    },
    repair: {
      text: 'Nígbà tí ó bá rọlẹ̀, kí ni ó sábà máa ń ṣẹlẹ̀?',
      help: 'Bí èdèkòyédè ṣe parí ṣe pàtàkì ju bí ó ṣe pariwo tó lọ.',
      options: {
        'We talk it through properly': 'A máa ń jíròrò rẹ̀ dáadáa',
        'One of us apologises and we move on':
          'Ẹnìkan tọrọ àforíjì a sì tẹ̀síwájú',
        'It fades out without being resolved': 'Ó máa ń kọjá láìyanjú',
        'It is never mentioned again': 'A kì í dárúkọ rẹ̀ mọ́',
        'It stays in the air for days': 'Ó máa ń wà lórí afẹ́fẹ́ fún ọjọ́ púpọ̀',
      },
    },
    challenge: {
      text: 'Kí ni ó ṣòro jù fún ọ?',
      options: {
        'Saying what I actually mean': 'Sísọ ohun tí mo ní lọ́kàn gidi',
        'Staying steady when it gets heated':
          'Dídúró ṣinṣin nígbà tí ó bá gbóná',
        'Understanding where they are coming from':
          'Lílóye ibi tí wọ́n ti ń bọ̀',
        'Stopping a disagreement escalating':
          'Dídá èdèkòyédè dúró kí ó má tóbi sí i',
        'The same thing happening again and again':
          'Ohun kan náà tó ń ṣẹlẹ̀ léraléra',
      },
    },
    goal: {
      text: 'Tí ohun kan bá yí padà, èwo ni yóò jẹ́?',
      options: {
        'We talk more openly': 'Kí a máa sọ̀rọ̀ ní gbangba sí i',
        'We argue without it turning into a wound':
          'Kí a jiyàn láìdi ọgbẹ́',
        'We feel close again': 'Kí a tún sún mọ́ ara wa',
        'I understand myself better': 'Kí n lóye ara mi dáadáa sí i',
        'We break the pattern we keep repeating':
          'Kí a fọ́ àpẹẹrẹ tí a ń tún ṣe',
      },
    },
    strength: {
      text: 'Kí ni o ti ń ṣe tẹ́lẹ̀ tó ń ràn ọ́ lọ́wọ́ ní àkókò líle?',
      help: 'Àṣà kékeré kan ṣoṣo pàápàá ṣe pàtàkì.',
      options: {
        'I care deeply about making things right':
          'Mo bìkítà gidigidi láti tún nǹkan ṣe',
        'I am willing to look at my own part':
          'Mo ṣetán láti wo apá tirẹ̀ mi',
        'I can usually steady myself once I have space':
          'Mo sábà máa ń farabalẹ̀ tí mo bá rí ààyè',
        'I try to be honest about what I feel':
          'Mo máa ń gbìyànjú láti sọ òótọ́ ìmọ̀lára mi',
        'Not sure right now': 'Mi ò dájú lọ́wọ́lọ́wọ́',
      },
    },
    when: {
      text: 'Ìgbà wo ni o máa fẹ́ kí KooS wà níbẹ̀?',
      help: 'Yan tó mẹ́ta.',
      options: {
        'When I am upset and need to settle':
          'Nígbà tí inú mi bá bàjẹ́ tí mo nílò ìfarabalẹ̀',
        'Before a conversation I am dreading':
          'Kí ìjíròrò tí mo ń bẹ̀rù tó bẹ̀rẹ̀',
        'Before I send a message I might regret':
          'Kí n tó rán ìránṣẹ́ tí mo lè kábàámọ̀ rẹ̀',
        'After an argument, to work out what happened':
          'Lẹ́yìn ìjà, láti lóye ohun tó ṣẹlẹ̀',
        'When I notice the same problem returning':
          'Nígbà tí mo bá kíyè sí ìṣòro kan náà tó ń padà wá',
      },
    },
    guide: {
      text: 'Báwo ni o ṣe fẹ́ kí KooS bá ọ sọ̀rọ̀?',
      options: {
        'Short questions that make me think':
          'Ìbéèrè kúkúrú tó máa mú mi ronú',
        'Clear steps to follow': 'Ìgbésẹ̀ tó ṣe kedere láti tẹ̀lé',
        'A conversation, where I explain the situation':
          'Ìjíròrò níbi tí mo ti ṣàlàyé ipò náà',
        'Practical suggestions I can use straight away':
          'Ìmọ̀ràn gidi tí mo lè lò lẹ́sẹ̀kẹsẹ̀',
      },
    },
    soloLooking: {
      text: 'Ní wíwo ẹ̀yìn, kí ni ó sábà máa ń ṣẹlẹ̀ jù?',
      help: 'Yan tó méjì tí ju kókó kan lọ bá hàn.',
      options: {
        'Not being able to talk about the hard things':
          'Àìlè sọ̀rọ̀ nípa àwọn nǹkan líle',
        'Trust, once it was damaged': 'Ìgbẹ́kẹ̀lé, nígbà tí ó bá bàjẹ́',
        'The same argument, over and over': 'Ìjà kan náà léraléra',
        'Drifting apart without a row': 'Jíjìnnà síra láìní ìjà gbangba',
        'I could not say what I actually needed':
          'Mi ò lè sọ ohun tí mo nílò gidi',
      },
    },
    soloReaction: {
      text: 'Nígbà tí ó bá le, kí ni o sábà máa ń ṣe?',
      help: 'Yan tó méjì tí ìhùwàsí rẹ bá yí padà.',
      options: {
        'Answered straight away, sometimes heated':
          'Mo dáhùn lẹ́sẹ̀kẹsẹ̀, nígbà míì pẹ̀lú ìbínú',
        'Explained myself, or defended my side':
          'Mo ṣàlàyé ara mi tàbí gbèjà apá mi',
        'Went quiet, or walked away': 'Mo dákẹ́ tàbí kúrò níbẹ̀',
        'Tried to fix it right there': 'Mo gbìyànjú láti yanjú rẹ̀ níbẹ̀',
        'Took time before I said anything': 'Mo gba àkókò kí n tó sọ̀rọ̀',
      },
    },
    soloPattern: {
      text: 'Ṣé èyíkéyìí nínú ìyẹn ti ṣẹlẹ̀ pẹ̀lú ju ẹnìkan lọ?',
      help: 'Ìdáhùn òótọ́ níbí wúlò ju èyí tó dùn lọ.',
      options: {
        'Yes, more than once': 'Bẹ́ẹ̀ ni, ju ẹ̀ẹ̀kan lọ',
        'Once or twice': 'Lẹ́ẹ̀kan tàbí lẹ́ẹ̀mejì',
        'Not that I have noticed': 'Kì í ṣe ohun tí mo kíyè sí',
        'I have not thought about it that way': 'Mi ò tíì rò ó bẹ́ẹ̀',
      },
    },
    soloTrigger: {
      text: 'Kí ni ó sábà máa ń bẹ̀rẹ̀ rẹ̀?',
      help: 'Yan tó méjì tó sábà máa ń ṣẹlẹ̀ jù.',
      options: {
        Money: 'Owó',
        'Time, and who did what': 'Àkókò àti ẹni tó ṣe kí ni',
        'Feeling unheard or dismissed': 'Ríro pé a kò gbọ́ mi',
        'Family, or people outside it': 'Ẹbí tàbí àwọn ènìyàn lóde',
        'Something small that was not really the thing':
          'Nǹkan kékeré tí kì í ṣe kókó gidi',
      },
    },
    soloRepair: {
      text: 'Nígbà tí ìjà bá rọlẹ̀, báwo ni ó ṣe sábà máa ń parí?',
      options: {
        'It got talked through properly': 'A jíròrò rẹ̀ dáadáa',
        'Someone apologised and it moved on':
          'Ẹnìkan tọrọ àforíjì a sì kọjá',
        'It faded out, unresolved': 'Ó kọjá láìyanjú',
        'It was never mentioned again': 'A kò dárúkọ rẹ̀ mọ́',
        'It sat there for days': 'Ó dúró níbẹ̀ fún ọjọ́ púpọ̀',
      },
    },
    soloStrength: {
      text: 'Kí ni o ṣe dáadáa, kódà nígbà náà?',
      help: 'Èyí ni apá tó yẹ kí o pa mọ́.',
      options: {
        'Stayed kind when it was hard': 'Mo rọra ṣe oore nígbà tí ó le',
        'Was honest, even when it cost me': 'Mo sọ òótọ́ kódà nígbà tí ó nira',
        'Kept showing up': 'Mo ń tẹ̀síwájú láti dúró tì í',
        'Knew when to give space': 'Mo mọ ìgbà láti fún ni ààyè',
        'I could not say yet': 'Mi ò lè sọ síbẹ̀',
      },
    },
    soloGoal: {
      text: 'Kí ni o máa fẹ́ kí ó yàtọ̀ ní ìgbà tó kàn?',
      options: {
        'Say what I mean, earlier': 'Sọ ohun tí mo ní lọ́kàn tẹ́lẹ̀',
        'Stay steady when it gets heated': 'Dúró ṣinṣin nígbà tí ó bá gbóná',
        'Notice a pattern before it repeats':
          'Kíyè sí àpẹẹrẹ kí ó tó tún ṣẹlẹ̀',
        'Understand myself and what I need':
          'Lóye ara mi àti ohun tí mo nílò',
        'Prepare myself for a healthier future relationship':
          'Múra sílẹ̀ fún ìbáṣepọ̀ ọjọ́ iwájú tó dára jù',
      },
    },
  },
  profiles: {
    interrupt: {
      label: 'Ìdáhùn kíákíá nígbà tí ọ̀rọ̀ bá gbóná',
      secondarySummary:
        'Ìdáhùn kíákíá tàbí ìgbèjà ara ẹni kí ìmọ̀lára tó farabalẹ̀.',
      looksLike:
        'Nígbà tí ìnira bá ga, ìtẹ̀sí ni láti dáhùn lẹ́sẹ̀kẹsẹ̀ kí ìmọ̀lára tó balẹ̀.',
      triggers:
        'Ríro pé a ń ṣàríwísí ọ, a kò lóye rẹ, tàbí àkókò ti kéré nígbà tí agbára ti dín kù.',
      conversationImpact:
        'Kódà òótọ́ tó tọ́ máa ń gbó ju bí o ṣe rò lọ, tí ọ̀rọ̀ fi ń yí sí ohùn dípò kókó.',
      weeklyAdjustment:
        'Nígbà tó kàn tí ọkàn rẹ bá ń lù kíákíá, dúró fún ìṣẹ́jú-àáyá mẹ́wàá kí o sọ pé: "Mo fẹ́ gbọ́ ọ dáadáa, fún mi ní ìṣẹ́jú kan kí n farabalẹ̀."',
      pathHeadline: 'O máa ń dáhùn kíákíá, o sì máa ń san owó rẹ̀ lẹ́yìn',
      pathBody:
        'Ààyè láàárín ìmọ̀lára àti sísọ ọ́ ni ibi tí ọ̀pọ̀ ìpalára ti ń ṣẹlẹ̀. KooS bẹ̀rẹ̀ níbẹ̀ pẹ̀lú ìdúró kúkúrú àti ìbéèrè méjì.',
      soloHeadline: 'Ààyè láàárín ìmọ̀lára àti sísọ ọ́',
      soloBody:
        'Ààyè yẹn ni ibi tí ọ̀pọ̀ ìpalára ti ṣẹlẹ̀, ó sì jẹ́ ohun tó wúlò jù láti yí padà kí ìbáṣepọ̀ tó kàn tó dé.',
      pathDoes: 'Mú ọ dúró ní ìṣẹ́jú-àáyá mẹ́wàá kí o tó sọ ohun tí o kò lè fà padà.',
      pathGives: [
        'Ìdúró kan ní kété tí ìnira bá bẹ̀rẹ̀',
        'Ìbéèrè méjì tó mú ọ dé kókó ohun tí o ní lọ́kàn',
        'Gbólóhùn tí o ní lọ́kàn, tí ó ṣetán pẹ̀lú ìfarabalẹ̀',
      ],
    },
    beforeYouSend: {
      label: 'Ìnira tí a gbé sínú ìránṣẹ́ kíkọ',
      secondarySummary:
        'Kíkọ ìránṣẹ́ tó le nígbà tí ẹ jìnnà síra, níbi tí ohùn ti máa ń ṣòro láti mọ̀.',
      looksLike:
        'Àkókò líle sábà máa ń ṣẹlẹ̀ lórí ìránṣẹ́ níbi tí ìdáhùn ìkánjú ti ń lọ kí òórùn ìbínú tó rọlẹ̀.',
      triggers:
        'Ìdáhùn kúkúrú, ìdákẹ́ pípẹ́, tàbí gbígbìyànjú láti yanjú ọ̀rọ̀ ọkàn lórí ìránṣẹ́ ní ọjọ́ iṣẹ́.',
      conversationImpact:
        'Ọ̀rọ̀ kíkọ kò ní ohùn tàbí ojú, nítorí náà ó lè dé gẹ́gẹ́ bí ẹ̀sùn kí ó sì dúró sórí fóònù.',
      weeklyAdjustment:
        'Kí o tó rán ìránṣẹ́ líle lọ́sẹ̀ yìí, fi sílẹ̀ fún ìṣẹ́jú márùn-ún kí o béèrè ohun tí o fẹ́ kí ẹni kejì nímọ̀lára ní ìlà àkọ́kọ́.',
      pathHeadline: 'Ìránṣẹ́ tí o fẹ́ rán yìí ni èyí tó yẹ láti wò',
      pathBody:
        'Ọ̀rọ̀ kíkọ máa ń wúwo ju ọ̀rọ̀ ẹnu lọ ó sì máa ń dúró níbẹ̀. KooS máa ń kà á pẹ̀lú rẹ kọ́kọ́.',
      soloHeadline: 'Ìránṣẹ́ tí o fẹ́ rán yìí ni èyí tó yẹ láti wò',
      soloBody:
        'Ọ̀rọ̀ kíkọ máa ń wúwo ó sì máa ń wà lórí fóònù. KooS ń ràn ọ́ lọ́wọ́ láti yẹ̀ ẹ́ wò kí o tó rán.',
      pathDoes: 'Ka ìránṣẹ́ náà pẹ̀lú rẹ kí ó tó lọ, nígbà tí o ṣì lè yí i padà.',
      pathGives: [
        'Bí ó ṣe ṣeé ṣe kí ó dé ọ̀dọ̀ wọn',
        'Ohun tí ó sọ tí o kò ní lọ́kàn',
        'Kókó kan náà, láìsí apá tó ń ṣe ìpalára',
      ],
    },
    twoTruths: {
      label: 'Fífà sẹ́yìn tàbí ríro pé a kò gbọ́ ọ',
      secondarySummary:
        'Dídákẹ́ láti pa àlàáfíà mọ́ nígbà tí ìbànújẹ́ tí a kò sọ ṣì wà nínú afẹ́fẹ́.',
      looksLike:
        'Nígbà tí èdèkòyédè bá wúwo, ìtẹ̀sí ni láti fà sẹ́yìn kí o má sọ ohun tó dun ọ́.',
      triggers:
        'Ríro pé a kọ̀ ọ́ sílẹ̀ tàbí ríro pé sísọ̀rọ̀ yóò mú ìjà náà pọ̀ sí i.',
      conversationImpact:
        'Fífà sẹ́yìn máa ń fúnni ní ìparọ́rọ́ fún ìgbà díẹ̀ ṣùgbọ́n ó fi ìtàn méjì ọ̀tọ̀ọ̀tọ̀ sílẹ̀ láìyanjú.',
      weeklyAdjustment:
        'Lẹ́ẹ̀kan lọ́sẹ̀ yìí, sọ gbólóhùn pẹ̀lẹ́ kan kí o tó dákẹ́: "Mo ń bẹ̀rẹ̀ sí í pa ẹnu mọ́ nítorí mo rò pé a kò gbọ́ mi, mo sì fẹ́ padà sí èyí lẹ́yìn ìsinmi kúkúrú."',
      pathHeadline: 'Ẹ̀yin méjèèjì tọ́ ní apá kan',
      pathBody:
        'Ọ̀pọ̀ ìjà jẹ́ ènìyàn méjì tó ní òye tí wọ́n ń ṣàpèjúwe apá ọ̀tọ̀ọ̀tọ̀ nǹkan kan náà. KooS ń ràn ọ́ lọ́wọ́ láti gbé méjèèjì papọ̀.',
      soloHeadline: 'Dídákẹ́ pàápàá jẹ́ ìpinnu kan',
      soloBody:
        'Fífà sẹ́yìn máa ń dà bí yíyẹra fún ìjà, ṣùgbọ́n ó sábà máa ń hàn bí lílọ. KooS ń ràn ọ́ lọ́wọ́ láti sọ òótọ́ rẹ nígbà tí ìjíròrò ṣì wà.',
      pathDoes: 'Ya ohun tó ṣẹlẹ̀ gidi sọ́tọ̀ kúrò lára ìpinnu tí o ṣe nípa rẹ̀.',
      pathGives: [
        'Apá tirẹ, tí a kọ sílẹ̀ kedere',
        'Apá tiwọn, tí a gbé yẹ̀ wò pẹ̀lú ọ̀wọ̀',
        'Apá tí ẹ̀yin méjèèjì ti gbà papọ̀ tẹ́lẹ̀',
      ],
    },
    playbook: {
      label: 'Èdèkòyédè kan náà nínú aṣọ tuntun',
      secondarySummary:
        'Àwọn ìyípo tí a ti mọ̀ tẹ́lẹ̀ tó ń padà wá lórí àwọn ìṣòro kékeré ojoojúmọ́.',
      looksLike:
        'Àwọn kókó ọ̀tọ̀ọ̀tọ̀ lókè máa ń padà sí ibi kan náà, tí nǹkan kékeré fi ń gbé ẹrù àtẹ̀yìnwá.',
      triggers:
        'Ìṣòro ojoojúmọ́ lórí àkókò, ìlànà, tàbí àṣìṣe kékeré tó ń rán ọ létí àpẹẹrẹ tẹ́lẹ̀.',
      conversationImpact:
        'Ó rọrùn láti dáhùn sí ìtàn ìyípo náà dípò ohun tó ń ṣẹlẹ̀ níwájú rẹ báyìí.',
      weeklyAdjustment:
        'Nígbà tó kàn tí o bá rí ìyípo náà tó ń bẹ̀rẹ̀, dárúkọ rẹ̀: "Mo rò pé a ń wọ inú ìyípo kan náà lẹ́ẹ̀kan sí i. Ṣé a lè dúró díẹ̀?"',
      pathHeadline: 'Ìjà kan náà ni, nínú aṣọ ọ̀tọ̀ọ̀tọ̀',
      pathBody:
        'Àpẹẹrẹ tí o lè dárúkọ ni àpẹẹrẹ tí o lè dá dúró. KooS ń pa àkọsílẹ̀ ohun tó ń padà wá àti ohun tó ṣiṣẹ́ tẹ́lẹ̀ mọ́.',
      soloHeadline: 'Ó tẹ̀lé ọ, ó sì yẹ kí o mọ̀',
      soloBody:
        'Àpẹẹrẹ tó hàn pẹ̀lú ju ẹnìkan lọ jẹ́ ìmọ̀ tó wúlò jù fún ìbáṣepọ̀ tó kàn.',
      pathDoes: 'Pa àkọsílẹ̀ ìjà tí ẹ ń jà léraléra àti ohun tó parí rẹ̀ tẹ́lẹ̀ mọ́.',
      pathGives: [
        'Àpẹẹrẹ tí a dárúkọ kí o lè rí i níwájú',
        'Ohun tó ṣiṣẹ́ tẹ́lẹ̀ àti ohun tó mú un burú sí i',
        'Ìkìlọ̀ pẹ̀lẹ́ nígbà tí ó bá tún bẹ̀rẹ̀',
      ],
    },
  },
}

export const QUIZ_DICTIONARIES: Record<Locale, QuizDictionary> = {
  en: EN_QUIZ,
  es: ES_QUIZ,
  pt: PT_QUIZ,
  et: ET_QUIZ,
  it: IT_QUIZ,
  yo: YO_QUIZ,
}

export function getQuizDictionary(locale: Locale, pseudo = false): QuizDictionary {
  const dict = QUIZ_DICTIONARIES[locale] ?? EN_QUIZ
  if (!pseudo) return dict
  const p = (s: string) => maybePseudo(s, true)
  const mapRecord = (rec: Record<string, string>) =>
    Object.fromEntries(Object.entries(rec).map(([k, v]) => [k, p(v)]))

  const questions: Record<string, QuizQuestionCopy> = {}
  for (const [id, q] of Object.entries(dict.questions)) {
    questions[id] = {
      text: p(q.text),
      help: q.help ? p(q.help) : undefined,
      options: mapRecord(q.options),
    }
  }

  const profiles = Object.fromEntries(
    Object.entries(dict.profiles).map(([id, prof]) => [
      id,
      {
        label: p(prof.label),
        secondarySummary: p(prof.secondarySummary),
        looksLike: p(prof.looksLike),
        triggers: p(prof.triggers),
        conversationImpact: p(prof.conversationImpact),
        weeklyAdjustment: p(prof.weeklyAdjustment),
        pathHeadline: p(prof.pathHeadline),
        pathBody: p(prof.pathBody),
        soloHeadline: p(prof.soloHeadline),
        soloBody: p(prof.soloBody),
        pathDoes: p(prof.pathDoes),
        pathGives: prof.pathGives.map(p) as [string, string, string],
      },
    ]),
  ) as unknown as Record<PathId, LocalizedPatternProfile>

  return {
    ui: {
      ...dict.ui,
      eyebrow: p(dict.ui.eyebrow),
      privacyNote: p(dict.ui.privacyNote),
      continueLabel: p(dict.ui.continueLabel),
      backLabel: p(dict.ui.backLabel),
      skipLabel: p(dict.ui.skipLabel),
      retakeLabel: p(dict.ui.retakeLabel),
      mirrorHeadlinePartnered: p(dict.ui.mirrorHeadlinePartnered),
      mirrorHeadlineSolo: p(dict.ui.mirrorHeadlineSolo),
      savePatternHeadline: p(dict.ui.savePatternHeadline),
      savePatternCta: p(dict.ui.savePatternCta),
    },
    questions,
    profiles,
  }
}

export function translateQuizOption(
  dict: QuizDictionary,
  questionId: string,
  canonicalOption: string,
): string {
  return dict.questions[questionId]?.options[canonicalOption] ?? canonicalOption
}

export function formatTemplate(
  template: string,
  vars: Record<string, string | number>,
): string {
  let out = template
  for (const [key, val] of Object.entries(vars)) {
    out = out.replaceAll(`{${key}}`, String(val))
  }
  return out
}
