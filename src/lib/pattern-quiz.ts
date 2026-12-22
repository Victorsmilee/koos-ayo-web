/**
 * THE PATTERN QUIZ. Twelve scenarios, five patterns.
 *
 * CANONICAL COPY. This file is duplicated in `apps/app/src/lib/pattern-quiz.ts`
 * in the private repository `Victorsmilee/koos-ayo`, and the two must stay
 * byte identical. `tests/pattern-quiz.test.ts` here and its twin there both
 * fail the build when they drift. Same arrangement as `operator.ts` and the
 * brand tokens: two deployed apps, one definition, and no shared package worth
 * building for one file.
 *
 * WHY IT IS IMPORT FREE
 * Two repositories with different module layouts cannot share an import path.
 * Every type this file needs is declared in it, including
 * `StartingPatternFocus`, which the app also declares in `koos-types.ts`.
 *
 * WHY THE WEBSITE HOLDS THE CANONICAL COPY
 * Decision of 15 Dec 2026, recorded in `docs/pattern-quiz-alignment.md` in the
 * private repository. Until then there were two different quizzes, both called
 * the pattern quiz, both at `/your-pattern`, sharing nothing but the number
 * twelve. The app's instrument won because its result already drives
 * onboarding; the public repository holds it because the quiz is public facing
 * on both hosts, as the research instrument already is.
 *
 * THE IDS NEVER CHANGE. `q1` to `q12`, and `q1_w` to `q12_e`. Translations
 * overlay text onto these ids and the pattern mapping is never translated, so
 * a reworded option keeps counting toward the same pattern.
 */

/**
 * Which practice onboarding starts someone on. Declared here rather than
 * imported so this file stays copyable between the two repositories.
 */
export type StartingPatternFocus =
  | 'pause_escalation'
  | 'untangle_assumptions'
  | 'calm_words'
  | 'repair_after_conflict';


export type PatternKey =
  | 'protective_withdrawal'
  | 'quick_defence'
  | 'urgent_pursuit'
  | 'quiet_appeasement'
  | 'heat_escalation';

export interface PatternOption {
  id: string;
  label: string;
  pattern: PatternKey;
  /** Short plain-language phrase used when explaining why a user got their result. */
  reasonSnippet: string;
  /*
   * The wording for someone who is not with anyone, where the ordinary label
   * assumes a partner. Added 22 Dec 2026: under the Stage 2 merge everybody
   * answers all twelve scenarios, so any "we" in a label would be put to
   * someone who answered `status` as single or separated. Only one option
   * needed one. `tests/quiz.test.ts` fails the build if another appears.
   */
  soloLabel?: string;
}

export interface PatternQuizQuestion {
  id: string;
  index: number;
  situation: string;
  prompt: string;
  /*
   * Added 22 Dec 2026 by the Stage 2 instrument merge.
   *
   * `aftermath` marks the two scenarios that are about what happens AFTER a
   * disagreement, or over time, rather than during one. Two separate things
   * need to know which those are, and they turn out to be the same two for the
   * same underlying reason rather than by coincidence: the safety detector
   * reads "did it go unresolved" from them, now that `repair` is retired, and
   * the solo path needs them in the past tense, because they are also the only
   * two that presuppose a relationship still happening.
   *
   * It is declared here because this file is the instrument, and the
   * hardcoded-id guard in `tests/instrument.test.ts` allows ids to be spelled
   * out in exactly one place: this one. Everything downstream derives.
   */
  aftermath?: boolean;
  /* The past-tense wording for someone who answered `status` with single or
   * separated. Only the `aftermath` scenarios have one; the other ten are
   * framed as "the other person" and read the same either way. */
  soloPrompt?: string;
  options: [
    PatternOption,
    PatternOption,
    PatternOption,
    PatternOption,
    PatternOption,
  ];
}

export interface PatternProfile {
  key: PatternKey;
  title: string;
  gentleHeadline: string;
  shortLabel: string;
  summary: string;
  whatItLooksLike: string[];
  commonTriggers: string[];
  communicationImpact: string;
  practicalAdjustment: {
    title: string;
    detail: string;
    exampleLine: string;
  };
  startingPatternFocus: StartingPatternFocus;
  relatedGuideSlug: string;
}

export interface PatternAnswerSelection {
  primaryOptionId: string;
  secondaryOptionId?: string | null;
}

export type PatternQuizAnswers = Record<string, PatternAnswerSelection>;

export interface PatternQuizResult {
  primary: PatternProfile;
  secondary: PatternProfile;
  scores: Record<PatternKey, number>;
  confidenceLevel: 'clear' | 'blended';
  confidenceNote: string;
  whyThisResult: string[];
  answeredCount: number;
  totalQuestions: number;
}

export const PATTERN_PROFILES: Record<PatternKey, PatternProfile> = {
  protective_withdrawal: {
    key: 'protective_withdrawal',
    title: 'Protective withdrawal',
    gentleHeadline: 'You may tend toward pulling back when tension rises',
    shortLabel: 'Protective withdrawal',
    summary:
      'When a conversation feels sharp, circular, or overwhelming, your nervous system often looks for space first. Going quiet is usually a way to avoid making things worse, not a sign that you do not care.',
    whatItLooksLike: [
      'Going quiet, giving shorter answers, or feeling your mind go blank mid-argument',
      'Wanting to step away before you say something regrettable',
      'Replaying what you wished you had said hours after the moment has passed',
    ],
    commonTriggers: [
      'Raised voices, rapid-fire questions, or feeling cornered into answering immediately',
      'Sensing that anything you say will be misunderstood or pulled into a bigger fight',
      'Long talks with no clear pause when you are already emotionally drained',
    ],
    communicationImpact:
      'Stepping back lowers your immediate overwhelm, yet an unannounced pause can leave the other person feeling shut out, which often makes them push harder for a response.',
    practicalAdjustment: {
      title: 'Name the pause and the return time',
      detail:
        'Instead of going quiet without explanation, give a two-sentence boundary that reassures the other person you are coming back.',
      exampleLine:
        '“I care about sorting this out, and I’m getting too overloaded to think clearly right now. Give me 25 minutes and I’ll come back so we can talk calmly.”',
    },
    startingPatternFocus: 'repair_after_conflict',
    relatedGuideSlug: 'why-do-i-shut-down-during-arguments',
  },
  quick_defence: {
    key: 'quick_defence',
    title: 'Quick defence',
    gentleHeadline: 'You may tend toward explaining and defending your intentions fast',
    shortLabel: 'Quick defence',
    summary:
      'When feedback feels unfair, inaccurate, or like a verdict on your character, you naturally jump in to correct the record. Under that reflex is usually a strong desire to be seen fairly and not blamed for things you did not mean.',
    whatItLooksLike: [
      'Clarifying the timeline or exact words before the other person has finished speaking',
      'Pointing out what you did right or what they did too when a complaint lands',
      'Feeling frustrated when an honest mistake turns into a story about your intentions',
    ],
    commonTriggers: [
      'Hearing “you always” or “you never” generalisations',
      'Feeling misread when you were genuinely trying to help',
      'Criticism delivered with an irritated tone or in front of other people',
    ],
    communicationImpact:
      'Explaining quickly feels logical to you, yet the other person often hears it as brushing off their feeling, so they repeat their point louder instead of hearing your side.',
    practicalAdjustment: {
      title: 'Reflect one true part before sharing your side',
      detail:
        'Acknowledge the impact on them for ten seconds first; it lowers their guard enough that your perspective can actually land.',
      exampleLine:
        '“I can see why that felt frustrating when plans changed late. That wasn’t my intention, and I want to share how it looked from my side too.”',
    },
    startingPatternFocus: 'untangle_assumptions',
    relatedGuideSlug: 'why-do-i-get-defensive-when-criticised',
  },
  urgent_pursuit: {
    key: 'urgent_pursuit',
    title: 'Urgent pursuit',
    gentleHeadline: 'You may tend toward trying to resolve tension right away',
    shortLabel: 'Urgent pursuit',
    summary:
      'Unresolved tension sits heavily with you, so you naturally push to talk it through until clarity returns. Beneath the urgency is usually a deep need for reassurance, honesty, and emotional closeness.',
    whatItLooksLike: [
      'Sending follow-up messages or asking “are we okay?” when someone pulls back',
      'Wanting to finish the conversation tonight rather than leaving it hanging',
      'Noticing your mind fill silence with worst-case interpretations',
    ],
    commonTriggers: [
      'Sudden quietness, short replies, or someone walking away without saying when they will return',
      'Vague answers that leave you guessing where you stand',
      'Feeling brushed past when something matters deeply to you',
    ],
    communicationImpact:
      'Your drive to repair shows how much the relationship matters, yet pushing harder while the other person feels flooded can cause them to retreat further, locking both of you into a chase-and-retreat loop.',
    practicalAdjustment: {
      title: 'Lead with the softer need instead of the follow-up pressure',
      detail:
        'Trade three urgent questions for one clear, low-pressure sentence that names what feels hard and invites a real time to talk.',
      exampleLine:
        '“Silence is hard for me because I start worrying we’re disconnected. If you need space tonight, can we agree on a time tomorrow to talk it through?”',
    },
    startingPatternFocus: 'pause_escalation',
    relatedGuideSlug: 'why-we-keep-having-the-same-arguments',
  },
  quiet_appeasement: {
    key: 'quiet_appeasement',
    title: 'Quiet appeasement',
    gentleHeadline: 'You may tend toward keeping the peace even at your own expense',
    shortLabel: 'Quiet appeasement',
    summary:
      'Harmony matters deeply to you, so you often absorb friction, soften your needs, or apologise quickly just to steady the room. Over time, carrying unspoken needs quietly can turn into exhaustion or quiet resentment.',
    whatItLooksLike: [
      'Saying “it’s fine, don’t worry about it” when something genuinely stung',
      'Apologising first just to end an uncomfortable silence',
      'Editing your real request down until it barely reflects what you need',
    ],
    commonTriggers: [
      'Sensing disappointment, tension, or a shift in someone’s mood',
      'Worrying that raising an issue will look needy, dramatic, or selfish',
      'Past experiences where honesty led to fallout instead of understanding',
    ],
    communicationImpact:
      'Smoothing things over avoids conflict today, yet it stops the other person from ever learning what actually works for you, so the same small hurts keep repeating.',
    practicalAdjustment: {
      title: 'State one small, specific need without apologising for having it',
      detail:
        'Practise asking clearly in a calm moment using a concrete request rather than hinting or swallowing it.',
      exampleLine:
        '“I’m not upset with you, and I want to be honest so it doesn’t build up: next time plans shift, could you text me earlier so I can adjust?”',
    },
    startingPatternFocus: 'calm_words',
    relatedGuideSlug: 'how-to-express-needs-without-starting-an-argument',
  },
  heat_escalation: {
    key: 'heat_escalation',
    title: 'Heat and fast escalation',
    gentleHeadline: 'You may tend toward reacting strongly when you feel unheard',
    shortLabel: 'Heat and escalation',
    summary:
      'When something feels unfair, dismissive, or repeated one too many times, frustration rises fast and comes out loudly or sharply. Underneath the heat is usually hurt, exhaustion, or feeling like calm words were not heard.',
    whatItLooksLike: [
      'Speaking sharper or louder than you intended once a sore spot is hit',
      'Bringing up past moments because the current moment feels like the last straw',
      'Feeling regret afterwards because the tone overshadowed what you were really trying to say',
    ],
    commonTriggers: [
      'Feeling dismissed, talked over, or brushed off after already trying to be patient',
      'Repeating the same request and seeing no change',
      'Tone that feels condescending, sarcastic, or cold',
    ],
    communicationImpact:
      'High intensity gets immediate attention, yet the other person usually reacts to the delivery rather than the valid hurt underneath, pulling the conversation into a fight about tone.',
    practicalAdjustment: {
      title: 'Insert a 90-second physical reset before replying',
      detail:
        'When your chest tightens or your voice starts to climb, buy ninety seconds to drop the edge so your actual point stays heard.',
      exampleLine:
        '“I’m getting really worked up and I don’t want to say this harshly. Let me take two minutes to catch my breath, then I want to tell you what felt hard for me.”',
    },
    startingPatternFocus: 'pause_escalation',
    relatedGuideSlug: 'how-to-reconnect-after-an-argument',
  },
};

export const PATTERN_QUIZ_QUESTIONS: PatternQuizQuestion[] = [
  {
    id: 'q1',
    index: 1,
    situation: 'Feeling unheard in a conversation',
    prompt:
      'You are explaining something important and the other person interrupts or misses your point. What do you tend to do first?',
    options: [
      {
        id: 'q1_w',
        label: 'Stop talking and think, “There is no point continuing this right now.”',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'stepping back when you feel talked over',
      },
      {
        id: 'q1_d',
        label: 'Jump back in quickly to correct what they got wrong about what you meant.',
        pattern: 'quick_defence',
        reasonSnippet: 'correcting misunderstandings immediately',
      },
      {
        id: 'q1_p',
        label: 'Keep re-explaining from another angle until you feel sure they get it.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'staying in the conversation until you feel truly understood',
      },
      {
        id: 'q1_a',
        label: 'Drop your point and let the conversation move on to keep things smooth.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'dropping your point to avoid friction',
      },
      {
        id: 'q1_e',
        label: 'Raise your voice or snap back because it feels like you are never listened to.',
        pattern: 'heat_escalation',
        reasonSnippet: 'reacting sharply when feeling brushed aside',
      },
    ],
  },
  {
    id: 'q2',
    index: 2,
    situation: 'Unexpected criticism',
    prompt:
      'Your partner or someone close says, “You didn’t really think about how that affected me.” What happens in your head and voice first?',
    soloPrompt:
      'Someone close to you says, “You didn’t really think about how that affected me.” What happened in your head and voice first?',
    options: [
      {
        id: 'q2_d',
        label: 'Immediately explain your reasoning so they see you did not mean harm.',
        pattern: 'quick_defence',
        reasonSnippet: 'explaining your intentions right away when criticised',
      },
      {
        id: 'q2_w',
        label: 'Go quiet and pull inward because you feel unfairly judged.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'closing off when feedback feels like a verdict',
      },
      {
        id: 'q2_a',
        label: 'Apologise quickly to calm the mood, even if you feel unsure it was all on you.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'apologising fast to steady the room',
      },
      {
        id: 'q2_e',
        label: 'Fire back with examples of times they were inconsiderate too.',
        pattern: 'heat_escalation',
        reasonSnippet: 'pushing back hard when blame feels one-sided',
      },
      {
        id: 'q2_p',
        label: 'Ask several questions right away to find out if they are pulling away from you.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'seeking immediate clarity when criticism creates distance',
      },
    ],
  },
  {
    id: 'q3',
    index: 3,
    situation: 'A cold or delayed reply',
    prompt:
      'After a tense moment, they leave your message on read or give a one-word reply. What are you most likely to do?',
    options: [
      {
        id: 'q3_p',
        label: 'Send a follow-up asking if they are upset and wanting to clear the air now.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'following up quickly when replies turn cold',
      },
      {
        id: 'q3_w',
        label: 'Put the phone away and match their distance until they reach out.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'matching silence with space of your own',
      },
      {
        id: 'q3_d',
        label: 'Draft a thorough message laying out every detail so nothing is misread.',
        pattern: 'quick_defence',
        reasonSnippet: 'spelling out every detail to prevent misinterpretation',
      },
      {
        id: 'q3_a',
        label: 'Send a light, friendly text pretending nothing happened to ease the tension.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'smoothing over awkward silence with warmth',
      },
      {
        id: 'q3_e',
        label: 'Text back something blunt calling out the cold shoulder.',
        pattern: 'heat_escalation',
        reasonSnippet: 'calling out coldness directly with frustration',
      },
    ],
  },
  {
    id: 'q4',
    index: 4,
    situation: 'A sudden change of plans',
    prompt:
      'Plans you were counting on change at the last minute and you feel let down. How do you usually handle it?',
    options: [
      {
        id: 'q4_a',
        label: 'Say “No worries at all” even though you feel genuinely disappointed inside.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'saying “it’s fine” even when disappointed',
      },
      {
        id: 'q4_e',
        label: 'Let your frustration show right away: “This always happens.”',
        pattern: 'heat_escalation',
        reasonSnippet: 'voicing frustration immediately when let down',
      },
      {
        id: 'q4_w',
        label: 'Say very little and withdraw for the rest of the evening.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'pulling away quietly when disappointment hits',
      },
      {
        id: 'q4_p',
        label: 'Push to talk through why it happened and lock in when you will see each other.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'wanting immediate reassurance when plans slip',
      },
      {
        id: 'q4_d',
        label: 'Point out everything you rearranged so they understand the inconvenience.',
        pattern: 'quick_defence',
        reasonSnippet: 'laying out the facts of what you adjusted',
      },
    ],
  },
  {
    id: 'q5',
    index: 5,
    situation: 'When a tone turns sharp',
    prompt:
      'An ordinary conversation suddenly shifts and the other person uses an impatient or sharp tone. What happens next?',
    options: [
      {
        id: 'q5_e',
        label: 'Your tone sharpens too, because you will not be spoken to like that.',
        pattern: 'heat_escalation',
        reasonSnippet: 'matching sharp tone when feeling disrespected',
      },
      {
        id: 'q5_w',
        label: 'Your energy drops and you feel an urge to end the conversation.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'shutting down when a conversation turns sharp',
      },
      {
        id: 'q5_d',
        label: 'You challenge their framing: “I was just asking a normal question.”',
        pattern: 'quick_defence',
        reasonSnippet: 'defending your original intent against a sharp tone',
      },
      {
        id: 'q5_a',
        label: 'You soften your voice and back off so it does not turn into a fight.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'softening and backing off when someone gets impatient',
      },
      {
        id: 'q5_p',
        label: 'You ask straight away what is really wrong and want to resolve it on the spot.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'digging straight in to fix a sudden shift in mood',
      },
    ],
  },
  {
    id: 'q6',
    index: 6,
    situation: 'Mid-argument overwhelm',
    prompt:
      'A disagreement has been going in circles for twenty minutes and emotions are high. What do you most want to do?',
    options: [
      {
        id: 'q6_w',
        label: 'Leave the room or go quiet until the noise in your head settles.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'needing space to calm down when talk goes in circles',
      },
      {
        id: 'q6_p',
        label: 'Keep talking until you reach an agreement, because walking away feels unbearable.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'wanting closure before stepping away',
      },
      {
        id: 'q6_e',
        label: 'Say the blunt thing you have been holding back just to break the loop.',
        pattern: 'heat_escalation',
        reasonSnippet: 'letting built-up frustration spill out to break a stalemate',
      },
      {
        id: 'q6_d',
        label: 'Rewind to the start of the conversation to show how the misunderstanding began.',
        pattern: 'quick_defence',
        reasonSnippet: 'retracing the exact sequence to prove where it went wrong',
      },
      {
        id: 'q6_a',
        label: 'Give in or agree with them just so the argument stops.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'conceding just to bring an exhausting argument to an end',
      },
    ],
  },
  {
    id: 'q7',
    index: 7,
    situation: 'Bringing up a sensitive need',
    prompt:
      'Something has been bothering you for days and you know you should mention it. What tends to happen?',
    options: [
      {
        id: 'q7_a',
        label: 'You wait, minimise it, or hope it fixes itself so you do not rock the boat.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'holding back needs to avoid rocking the boat',
      },
      {
        id: 'q7_e',
        label: 'You hold it until a small trigger makes it come out stronger than planned.',
        pattern: 'heat_escalation',
        reasonSnippet: 'having bottled-up frustration surface all at once',
      },
      {
        id: 'q7_p',
        label: 'You bring it up urgently and want a clear answer before moving on.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'seeking fast, direct resolution once something weighs on you',
      },
      {
        id: 'q7_d',
        label: 'You prepare your evidence in advance so they cannot dismiss your point.',
        pattern: 'quick_defence',
        reasonSnippet: 'building a watertight case before raising a concern',
      },
      {
        id: 'q7_w',
        label: 'You pull back slightly rather than risking a messy conversation.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'creating quiet distance rather than risking conflict',
      },
    ],
  },
  {
    id: 'q8',
    index: 8,
    situation: 'When the other person asks for space',
    prompt:
      'In the middle of a disagreement, they say, “I can’t talk about this right now.” What is your honest gut reaction?',
    options: [
      {
        id: 'q8_p',
        label: 'Anxiety spikes and you want to say, “Just five more minutes so we finish this.”',
        soloLabel:
          'Anxiety spikes and you want to say, “Just five more minutes, so this gets finished.”',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'feeling unsettled when a conversation pauses unresolved',
      },
      {
        id: 'q8_w',
        label: 'Relief mixed with guardedness, so you retreat into your own corner too.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'retreating into your own space when someone pauses',
      },
      {
        id: 'q8_e',
        label: 'Frustration, because it feels like they are shutting you down to avoid accountability.',
        pattern: 'heat_escalation',
        reasonSnippet: 'feeling provoked when a pause feels like avoidance',
      },
      {
        id: 'q8_a',
        label: 'Worry that you pushed too hard, so you quickly say, “Sorry, forget I mentioned it.”',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'pulling back your concern to avoid upsetting them',
      },
      {
        id: 'q8_d',
        label: 'An urge to add one last clarifying sentence so they do not walk away with the wrong idea.',
        pattern: 'quick_defence',
        reasonSnippet: 'needing to leave the record straight before pausing',
      },
    ],
  },
  {
    id: 'q9',
    index: 9,
    situation: 'When you realise you made a mistake',
    prompt:
      'You notice that something you said or forgot genuinely hurt the other person. What is hardest for you in that moment?',
    options: [
      {
        id: 'q9_d',
        label: 'Saying sorry without adding “but here is why I did it.”',
        pattern: 'quick_defence',
        reasonSnippet: 'wanting your context heard alongside an apology',
      },
      {
        id: 'q9_w',
        label: 'Staying emotionally present instead of shutting down from guilt or embarrassment.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'pulling inward when guilt or tension feels heavy',
      },
      {
        id: 'q9_p',
        label: 'Giving them breathing room instead of over-explaining until they reassure you.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'wanting immediate reassurance that everything is okay',
      },
      {
        id: 'q9_a',
        label: 'Not over-apologising and taking responsibility for things that were not yours.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'taking on extra blame to restore peace quickly',
      },
      {
        id: 'q9_e',
        label: 'Staying calm if they express their hurt with frustration or anger.',
        pattern: 'heat_escalation',
        reasonSnippet: 'reacting to their anger even when you want to repair',
      },
    ],
  },
  {
    id: 'q10',
    index: 10,
    situation: 'The same argument returning again',
    aftermath: true,
    soloPrompt:
      'When the same argument kept coming back, what did you usually do first?',
    prompt:
      'A familiar topic you have argued about before comes back up on an ordinary evening. What is your most familiar response?',
    options: [
      {
        id: 'q10_w',
        label: 'Mentally check out, because you already feel like you know how this ends.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'checking out mentally when an old loop restarts',
      },
      {
        id: 'q10_e',
        label: 'Feel an instant wave of impatience because you have been over this so many times.',
        pattern: 'heat_escalation',
        reasonSnippet: 'flaring up faster when an old frustration repeats',
      },
      {
        id: 'q10_d',
        label: 'Point out all the ways you have already tried to fix your side of it.',
        pattern: 'quick_defence',
        reasonSnippet: 'highlighting your past effort when old issues resurface',
      },
      {
        id: 'q10_p',
        label: 'Push for a deeper talk right now so you can finally break the cycle.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'pushing harder to break a repeating cycle on the spot',
      },
      {
        id: 'q10_a',
        label: 'Smooth it over quickly so the evening is not ruined.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'smoothing over recurring issues to protect the mood',
      },
    ],
  },
  {
    id: 'q11',
    index: 11,
    situation: 'A boundary feels crossed',
    prompt:
      'Someone close makes a decision that affects you without checking in first. How do you usually respond?',
    options: [
      {
        id: 'q11_a',
        label: 'Go along with it outwardly while quietly feeling resentful or drained.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'going along outwardly while feeling quietly stretched',
      },
      {
        id: 'q11_e',
        label: 'Confront it immediately with sharp words because it feels disrespectful.',
        pattern: 'heat_escalation',
        reasonSnippet: 'pushing back forcefully when a boundary feels ignored',
      },
      {
        id: 'q11_d',
        label: 'Lay out logically why the process was unfair and what they should have done.',
        pattern: 'quick_defence',
        reasonSnippet: 'debating the fairness and logic of what happened',
      },
      {
        id: 'q11_w',
        label: 'Step back and become cooler rather than having a direct confrontation.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'becoming quieter and more distant after a boundary miss',
      },
      {
        id: 'q11_p',
        label: 'Ask right away why they did not include you and what that means for the two of you.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'seeking immediate answers about what a miss means for the relationship',
      },
    ],
  },
  {
    id: 'q12',
    index: 12,
    situation: 'The morning after a tough disagreement',
    aftermath: true,
    soloPrompt:
      'On the morning after a tough disagreement, what did you usually do first?',
    prompt:
      'Things were tense last night and neither of you has mentioned it yet this morning. What feels most like you?',
    options: [
      {
        id: 'q12_p',
        label: 'Bring it up early because acting normal while tension lingers feels impossible.',
        pattern: 'urgent_pursuit',
        reasonSnippet: 'needing to clear lingering tension before acting normal',
      },
      {
        id: 'q12_a',
        label: 'Make coffee or act extra warm, hoping the awkwardness melts away on its own.',
        pattern: 'quiet_appeasement',
        reasonSnippet: 'using warmth to bypass an awkward follow-up talk',
      },
      {
        id: 'q12_w',
        label: 'Keep things polite and surface-level until you feel sure it is safe to talk.',
        pattern: 'protective_withdrawal',
        reasonSnippet: 'staying guarded until the emotional air feels safe again',
      },
      {
        id: 'q12_d',
        label: 'Bring up the part where you still feel misunderstood so it does not stay skewed.',
        pattern: 'quick_defence',
        reasonSnippet: 'wanting misunderstandings cleared up before moving on',
      },
      {
        id: 'q12_e',
        label: 'Feel a mix of leftover frustration and regret over how heated last night got.',
        pattern: 'heat_escalation',
        reasonSnippet: 'carrying leftover heat or regret after an intense argument',
      },
    ],
  },
];

const PATTERN_ORDER: PatternKey[] = [
  'protective_withdrawal',
  'quick_defence',
  'urgent_pursuit',
  'quiet_appeasement',
  'heat_escalation',
];

export function scorePatternQuiz(answers: PatternQuizAnswers): PatternQuizResult {
  const scores: Record<PatternKey, number> = {
    protective_withdrawal: 0,
    quick_defence: 0,
    urgent_pursuit: 0,
    quiet_appeasement: 0,
    heat_escalation: 0,
  };

  const snippetsByPattern: Record<PatternKey, string[]> = {
    protective_withdrawal: [],
    quick_defence: [],
    urgent_pursuit: [],
    quiet_appeasement: [],
    heat_escalation: [],
  };

  let answeredCount = 0;

  for (const question of PATTERN_QUIZ_QUESTIONS) {
    const selection = answers[question.id];
    if (!selection?.primaryOptionId) continue;

    const primaryOption = question.options.find(
      (opt) => opt.id === selection.primaryOptionId
    );
    if (!primaryOption) continue;

    answeredCount += 1;
    scores[primaryOption.pattern] += 2;
    snippetsByPattern[primaryOption.pattern].push(primaryOption.reasonSnippet);

    if (
      selection.secondaryOptionId &&
      selection.secondaryOptionId !== selection.primaryOptionId
    ) {
      const secondaryOption = question.options.find(
        (opt) => opt.id === selection.secondaryOptionId
      );
      if (secondaryOption) {
        scores[secondaryOption.pattern] += 1;
        snippetsByPattern[secondaryOption.pattern].push(
          secondaryOption.reasonSnippet
        );
      }
    }
  }

  const ranked = [...PATTERN_ORDER].sort((a, b) => scores[b] - scores[a]);
  const primaryKey = ranked[0];
  const secondaryKey = ranked[1];

  const primaryScore = scores[primaryKey];
  const secondaryScore = scores[secondaryKey];
  const gap = primaryScore - secondaryScore;

  const confidenceLevel: 'clear' | 'blended' =
    answeredCount >= 8 && gap >= 4 ? 'clear' : 'blended';

  const primaryProfile = PATTERN_PROFILES[primaryKey];
  const secondaryProfile = PATTERN_PROFILES[secondaryKey];

  const confidenceNote =
    confidenceLevel === 'clear'
      ? `Your answers leaned fairly consistently toward ${primaryProfile.shortLabel.toLowerCase()}, with ${secondaryProfile.shortLabel.toLowerCase()} showing up as a secondary backup when stress stays high. Even clear patterns shift with energy, context, and who you are talking to, so treat this as a useful starting lens rather than a fixed personality label or clinical diagnosis.`
      : `Your answers were closely split between ${primaryProfile.shortLabel.toLowerCase()} and ${secondaryProfile.shortLabel.toLowerCase()}. That is very common: most people shift how they react depending on the topic, tone, and how safe the moment feels. Treat this as a flexible reflection starting point, not a label or diagnosis.`;

  const uniquePrimarySnippets = Array.from(
    new Set(snippetsByPattern[primaryKey])
  ).slice(0, 2);
  const uniqueSecondarySnippets = Array.from(
    new Set(snippetsByPattern[secondaryKey])
  ).slice(0, 1);

  const whyThisResult: string[] = [];

  if (uniquePrimarySnippets.length > 0) {
    whyThisResult.push(
      `Across the 12 situations, your most frequent instinct involved ${uniquePrimarySnippets.join(' and ')}.`
    );
  }
  if (uniqueSecondarySnippets.length > 0 && secondaryScore > 0) {
    whyThisResult.push(
      `Your secondary tendency (${secondaryProfile.title.toLowerCase()}) also appeared when you chose ${uniqueSecondarySnippets[0]}.`
    );
  }
  whyThisResult.push(
    `Rather than sorting you into one rigid type, KooS weights both your primary reaction and any backup reactions you selected across different disagreement moments.`
  );

  return {
    primary: primaryProfile,
    secondary: secondaryProfile,
    scores,
    confidenceLevel,
    confidenceNote,
    whyThisResult,
    answeredCount,
    totalQuestions: PATTERN_QUIZ_QUESTIONS.length,
  };
}
