/**
 * KooS product experiences catalog.
 *
 * Every one of these is now built and live in the signed-in app at
 * app.koos-ayo.com, free to test during early access (Product Owner
 * decisions, 30 Dec 2026). This public website is a different surface from
 * the app, so a reader here has not signed in yet; the copy stays written in
 * conditional, careful language on purpose, not because the feature is
 * unbuilt, but because a public page should never promise what an AI feature
 * will do for a specific person before they are even in it.
 *
 * Powers the Products header dropdown, the /products overview hub, individual
 * statically generated /products/[slug] pages, /sitemap.xml, and Schema.org
 * structured data.
 *
 * VOICE AND CLAIMS CONTRACT
 * - Product names match Brief v2 exactly: Reaction Interrupt, Before You Send,
 *   Two Truths, Challenge Me, Speak with Soul, Outcome Feedback, Relationship
 *   Playbook.
 * - AI capability is written in conditional, careful language so
 *   scripts/check-claims.py stays green and visitors get honest expectations,
 *   not a guarantee about what will happen for them.
 * - Zero em dashes, zero exclamation marks, zero clinical labels, zero
 *   present-tense promises about what an AI feature will do.
 */

export type ProductStage =
  | 'Before and during'
  | 'Perspective and choice'
  | 'Afterwards'

export type ProductExperience = {
  slug: string
  name: string
  stage: ProductStage
  shortDescription: string
  headline: string
  description: string
  intro: string
  whenYouWouldUseIt: string
  howItWouldHelp: readonly { title: string; body: string }[]
  exampleMoment: {
    situation: string
    usualReaction: string
    steadierMove: string
  }
  boundaries: readonly string[]
  relatedSlugs: readonly string[]
}

export const PRODUCTS: readonly ProductExperience[] = [
  {
    slug: 'reaction-interrupt',
    name: 'Reaction Interrupt',
    stage: 'Before and during',
    shortDescription: 'Pause in the ten seconds before heated words take over.',
    headline: 'Catch the ten seconds before you say something you cannot take back',
    description:
      'Reaction Interrupt is a planned KooS experience designed to create a calm pause between feeling triggered and replying in heat.',
    intro:
      'Most arguments do not turn painful because of the original topic. They turn painful in the brief gap between feeling stung and answering at full speed. Reaction Interrupt is planned to sit right inside that gap.',
    whenYouWouldUseIt:
      'Late in the evening or mid-disagreement when your pulse rises, defensiveness kicks in, and the urge to snap back or walk out feels automatic.',
    howItWouldHelp: [
      {
        title: 'Create a short, structured pause',
        body: 'Designed to slow the moment for ten to thirty seconds before a heated sentence leaves your mouth or screen.',
      },
      {
        title: 'Separate the fact from the immediate story',
        body: 'Would invite you to name what actually happened separately from the conclusion your frustration jumped to.',
      },
      {
        title: 'Surface the sentence you actually mean',
        body: 'Built to help you arrive at one calm, honest line so your real point is not buried underneath tone.',
      },
    ],
    exampleMoment: {
      situation:
        'Your partner makes a clipped comment about plans you forgot to confirm.',
      usualReaction:
        '"Nothing I do is ever enough for you. Why do you always assume the worst?"',
      steadierMove:
        '"I missed confirming that, and hearing it said sharply stung. Give me a minute to steady myself so we can sort the plan properly."',
    },
    boundaries: [
      'Designed for one person working privately on their own reactions.',
      'Never sends messages for you and never shares anything with your partner.',
      'Not therapy, not a diagnosis, and not meant for unsafe or coercive dynamics.',
    ],
    relatedSlugs: ['before-you-send', 'speak-with-soul', 'two-truths'],
  },
  {
    slug: 'before-you-send',
    name: 'Before You Send',
    stage: 'Perspective and choice',
    shortDescription: 'Preview how a tense draft message might land before pressing send.',
    headline: 'Look at the message before it stays on their screen all evening',
    description:
      'Before You Send is a planned KooS tone check designed to preview how a difficult text might land before you choose what to send.',
    intro:
      'Written words strip away warmth, expression, and tone, and they stay sitting on a screen long after the mood passes. Before You Send is planned as a calm checkpoint whenever a difficult conversation spills into text.',
    whenYouWouldUseIt:
      'While apart during a busy day when a short reply lands badly and you have drafted a sharp paragraph you are tempted to fire off immediately.',
    howItWouldHelp: [
      {
        title: 'Spot the hidden edge in a draft',
        body: 'Designed to reflect back how the opening sentence might be read by someone who cannot hear your tone of voice.',
      },
      {
        title: 'Keep your real point intact',
        body: 'Would focus on clarifying what you genuinely need without asking you to swallow your boundary or shrink your feelings.',
      },
      {
        title: 'Leave every decision in your hands',
        body: 'You would decide whether to edit the draft, wait until you speak in person, or send nothing at all.',
      },
    ],
    exampleMoment: {
      situation:
        'You sent a thoughtful message hours ago and got a two-word answer back.',
      usualReaction:
        '"Fine, clearly I am the only one who cares about sorting this out. Forget it."',
      steadierMove:
        '"That brief reply left me feeling brushed off. Are you just slammed today, or can we talk for ten minutes tonight?"',
    },
    boundaries: [
      'KooS never sends a message on your behalf and never connects to your messaging apps.',
      'Built to protect honest boundaries, never to coach self-silencing in an unsafe relationship.',
      'Not therapy and not a diagnosis.',
    ],
    relatedSlugs: ['reaction-interrupt', 'challenge-me', 'two-truths'],
  },
  {
    slug: 'two-truths',
    name: 'Two Truths',
    stage: 'Perspective and choice',
    shortDescription: 'Hold your side and their possible side at the same time.',
    headline: 'Hold both perspectives without erasing your own experience',
    description:
      'Two Truths is a planned KooS experience designed to hold your experience and another plausible perspective side by side without picking a winner.',
    intro:
      'Many stalemates happen when two reasonable people describe opposite halves of the same moment. Two Truths is planned to put both perspectives on the table calmly so neither person has to lose for the conversation to move.',
    whenYouWouldUseIt:
      'After an argument goes quiet, lingers for days, or leaves you convinced your view is the only fair reading of what happened.',
    howItWouldHelp: [
      {
        title: 'Put your own side into clear words first',
        body: 'Designed to name what stung for you plainly before asking you to look at any other angle.',
      },
      {
        title: 'Consider a charitable second reading',
        body: 'Would explore what might also be true for the other person without excusing behaviour that crossed a boundary.',
      },
      {
        title: 'Find the shared ground underneath',
        body: 'Planned to highlight what both sides may actually want, giving you a calmer opening sentence when you reconnect.',
      },
    ],
    exampleMoment: {
      situation:
        'You want to talk through a disagreement tonight; they want to stop talking and go to sleep.',
      usualReaction:
        '"Walking away proves you do not care about how hurt I am."',
      steadierMove:
        '"I need to know this will not just disappear, and I can see you are overwhelmed tonight. Can we agree on a time tomorrow to finish this?"',
    },
    boundaries: [
      'Never takes sides, never acts as a judge, and never asks you to excuse mistreatment.',
      'Everything remains private to your own account with zero partner visibility.',
      'Not therapy and not a diagnosis.',
    ],
    relatedSlugs: ['challenge-me', 'reaction-interrupt', 'relationship-playbook'],
  },
  {
    slug: 'challenge-me',
    name: 'Challenge Me',
    stage: 'Perspective and choice',
    shortDescription: 'Opt-in respectful pushback when you want your assumptions tested.',
    headline: 'Honest, opt-in pushback instead of automatic agreement',
    description:
      'Challenge Me is a planned opt-in KooS mode designed to gently question your assumptions rather than validating every impulse.',
    intro:
      'Generic chat tools tend to agree with whichever side types first, which feels comforting for five minutes and makes the real conversation harder afterwards. Challenge Me is planned as an explicit opt-in mode when you want steady honesty.',
    whenYouWouldUseIt:
      'When you suspect you might be reacting to an old story, reading bad intent into a neutral moment, or building a case instead of seeking clarity.',
    howItWouldHelp: [
      {
        title: 'Only switches on when you ask for it',
        body: 'Planned strictly as an opt-in mode so you never feel blindsided or lectured when you simply need space to settle.',
      },
      {
        title: 'Pressure-tests assumptions calmly',
        body: 'Would ask one or two grounded questions about what you know for certain versus what you assumed.',
      },
      {
        title: 'Highlights blind spots without blame',
        body: 'Designed to stay respectful and steady, helping you spot your own part without turning into self-criticism.',
      },
    ],
    exampleMoment: {
      situation:
        'You are convinced your partner ignored your suggestion on purpose.',
      usualReaction:
        'Rehearsing a list of past mistakes to prove they never listen to you.',
      steadierMove:
        'Noticing you have not yet asked what they heard, and opening with curiosity instead of an accusation.',
    },
    boundaries: [
      'Always opt-in and always respectful, never harsh or shaming.',
      'Never trains public AI models on what you share.',
      'Not therapy, not counselling, and not a diagnosis.',
    ],
    relatedSlugs: ['two-truths', 'before-you-send', 'outcome-feedback'],
  },
  {
    slug: 'speak-with-soul',
    name: 'Speak with Soul',
    stage: 'Before and during',
    shortDescription: 'Planned voice reflection for moments when typing feels too slow.',
    headline: 'Talk it out privately when typing is the last thing you want to do',
    description:
      'Speak with Soul is a planned KooS voice reflection experience designed for moments when speaking out loud feels easier than typing.',
    intro:
      'When you are tired, upset, or pacing after a tense conversation, staring at a keyboard can add friction instead of relief. Speak with Soul is planned as a calm voice-first option to let you think out loud privately.',
    whenYouWouldUseIt:
      'On a walk after a difficult evening or in a quiet room when you want to untangle swirling thoughts out loud before deciding what to say next.',
    howItWouldHelp: [
      {
        title: 'Hands-free space to decompress',
        body: 'Designed for short, unhurried voice reflection when typing feels clumsy or rushed.',
      },
      {
        title: 'Turn scattered frustration into one clear thought',
        body: 'Planned to reflect back the core feeling and practical next step in plain language once you finish speaking.',
      },
      {
        title: 'Private by design',
        body: 'Intended to remain strictly under your control, with clear options to edit or delete reflections whenever you choose.',
      },
    ],
    exampleMoment: {
      situation:
        'You stepped outside after a tense kitchen argument and your thoughts are racing.',
      usualReaction:
        'Replaying the fight in silence for an hour and walking back in even more guarded.',
      steadierMove:
        'Talking through what actually stung for two minutes, catching the real need underneath, and returning with one calm opening line.',
    },
    boundaries: [
      'Voice is used only for the reply you asked for, never kept as a running recording.',
      'Never shares audio or reflections with anyone else and never trains public AI models.',
      'Not therapy, not crisis care, and not a diagnosis.',
    ],
    relatedSlugs: ['reaction-interrupt', 'two-truths', 'outcome-feedback'],
  },
  {
    slug: 'outcome-feedback',
    name: 'Outcome Feedback',
    stage: 'Afterwards',
    shortDescription: 'A one-tap check-in later to notice what actually worked in real life.',
    headline: 'Come back a day later to see what actually helped',
    description:
      'Outcome Feedback is a planned KooS check-in designed to note whether a response made things better, the same, or worse in real life.',
    intro:
      'Most relationship tools disappear the moment you close the screen, so nobody ever finds out whether an approach truly helped. Outcome Feedback is planned as a quiet one-tap follow-up once the real conversation has happened.',
    whenYouWouldUseIt:
      'The morning after a hard conversation, when the dust has settled and you can tell honestly whether pausing or wording things differently shifted the dynamic.',
    howItWouldHelp: [
      {
        title: 'One-tap real-world check-in',
        body: 'Planned around three simple options: better, the same, or worse, with zero lengthy journaling required.',
      },
      {
        title: 'Separate good-sounding advice from what works for you',
        body: 'Designed to highlight which specific adjustments lowered tension in your actual day-to-day moments.',
      },
      {
        title: 'Feed only what you confirm into your playbook',
        body: 'Intended to keep only the takeaways you explicitly choose to save, editable or erasable at any time.',
      },
    ],
    exampleMoment: {
      situation:
        'Yesterday you tried asking for ten minutes before replying instead of defending immediately.',
      usualReaction:
        'Forgetting what made the evening go better and slipping back into old habits two weeks later.',
      steadierMove:
        'Tapping "Better" the next day and noting one line that helped, so it stays ready the next time tension rises.',
    },
    boundaries: [
      'No hidden scoring, no partner grading, and no shared dashboard.',
      'You stay in full control of every saved note and can delete it anytime.',
      'Not therapy and not a diagnosis.',
    ],
    relatedSlugs: ['relationship-playbook', 'reaction-interrupt', 'challenge-me'],
  },
  {
    slug: 'relationship-playbook',
    name: 'Relationship Playbook',
    stage: 'Afterwards',
    shortDescription: 'Your private, editable record of recurring loops and what helps.',
    headline: 'A private playbook built only from what you choose to keep',
    description:
      'Relationship Playbook is a planned private KooS space designed to keep the repeating patterns and practical moves you choose to save.',
    intro:
      'A repeating argument is much easier to interrupt once you can recognise its opening lines. Relationship Playbook is planned as your editable personal reference of what triggers tension and what actually steadied things last time.',
    whenYouWouldUseIt:
      'Whenever the same disagreement starts resurfacing in new clothes and you want a quiet reminder of what helped break the cycle before.',
    howItWouldHelp: [
      {
        title: 'Name familiar loops plainly',
        body: 'Planned to summarise recurring friction points in your own everyday words rather than clinical jargon.',
      },
      {
        title: 'Keep what worked within easy reach',
        body: 'Designed to store the specific pauses, phrases, or boundaries you confirmed helped after past conversations.',
      },
      {
        title: 'Transparent and editable from top to bottom',
        body: 'You would be able to read, rewrite, export, or delete any entry whenever you want, with zero hidden profiling.',
      },
    ],
    exampleMoment: {
      situation:
        'Sunday evening logistics start turning into the exact same argument you had last month.',
      usualReaction:
        'Getting pulled straight back into the familiar loop before realising it is the same pattern.',
      steadierMove:
        'Recognising the cue early and using the calmer check-in line you saved after it worked last time.',
    },
    boundaries: [
      'Strictly private to you with no partner access, no ads, and no public AI training.',
      'Saves only what you confirm; never silently builds a hidden profile.',
      'Not therapy and not a diagnosis.',
    ],
    relatedSlugs: ['outcome-feedback', 'two-truths', 'reaction-interrupt'],
  },
] as const

export function getProduct(slug: string): ProductExperience | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

export function getRelatedProducts(
  product: ProductExperience,
): readonly ProductExperience[] {
  return product.relatedSlugs
    .map((slug) => getProduct(slug))
    .filter((item): item is ProductExperience => Boolean(item))
}
