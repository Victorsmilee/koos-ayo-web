import type { PhotoId } from '@/lib/photos'

/**
 * Problem-led relationship guides, defined in one place so the /guides hub,
 * individual /guides/[slug] pages, sitemap.ts, llms.txt, and JSON-LD schema
 * stay permanently in sync.
 *
 * Copy rules enforced by tests and scripts:
 * - Zero em dashes or non-numeric en dashes.
 * - Zero clinical or shaming labels, zero exclamation marks, zero "spouse".
 * - Never state a fixed quiz question count ("about two minutes" only).
 */

export type GuideSubpoint = {
  heading: string
  body: string
}

export type GuideSection = {
  heading: string
  paragraphs: readonly string[]
  subpoints?: readonly GuideSubpoint[]
}

export type Guide = {
  slug: string
  title: string
  description: string
  category: string
  readingTime: string
  publishedDate: string
  photoId: PhotoId
  shareQuote: string
  safetyRelevant: boolean
  intro: string
  sections: readonly GuideSection[]
  relatedSlugs: readonly string[]
}

export const GUIDES: readonly Guide[] = [
  {
    slug: 'why-we-keep-having-the-same-arguments',
    title: 'Why do we keep having the same arguments?',
    description:
      'Why different everyday disagreements circle back to the same dead end, ' +
      'and how naming the repeating loop changes what happens in the next thirty seconds.',
    category: 'Repeating patterns',
    readingTime: '5 min read',
    publishedDate: '2026-12-12',
    photoId: 'listening',
    shareQuote:
      'Most couples do not have fifty different arguments. They have one familiar loop wearing fifty different coats.',
    safetyRelevant: false,
    intro:
      'It starts over dishes, a late reply, or who forgot to mention a change of plans. Ten minutes later, neither of you is talking about the original topic anymore. You are standing inside a script you could almost recite from memory.',
    sections: [
      {
        heading: 'The surface topic is rarely the real engine',
        paragraphs: [
          'When an everyday mistake triggers a reaction that feels ten times larger than the moment itself, the conversation has usually stopped being about logistics. It has quietly become a test of whether you matter, whether you are respected, or whether you are carrying too much alone.',
          'Because neither person names that deeper question directly, you both argue harder about the facts. One person brings evidence, the other defends their intentions, and the underlying worry stays untouched.',
        ],
      },
      {
        heading: 'How two protective habits lock together',
        paragraphs: [
          'Repeating arguments survive because each person reacts to the other person’s protection rather than their hurt. The faster one person pushes to resolve it right now, the more cornered the other feels. The quieter one person goes, the more abandoned the other feels.',
        ],
        subpoints: [
          {
            heading: 'Fact versus story',
            body: 'The fact is that a message went unanswered for three hours. The story is that they stopped caring. Arguments escalate when the story gets spoken as if it were the fact.',
          },
          {
            heading: 'Reacting to history instead of tonight',
            body: 'Even a small misstep pulls in the memory of the last five times it happened, making a calm response feel impossible unless someone slows down.',
          },
        ],
      },
      {
        heading: 'Three small ways to step out of the loop on your own',
        paragraphs: [
          'You do not need both people to agree on a new communication system before anything shifts. Changing one predictable move on your side changes the choreography for both of you.',
        ],
        subpoints: [
          {
            heading: 'Name the loop instead of arguing inside it',
            body: 'Try saying quietly: "I think we are in that familiar circle again where I push and you pull back. Can we pause for ten minutes before we keep going?"',
          },
          {
            heading: 'Ask what you are actually protecting',
            body: 'Before replying, finish one private sentence: "The part that actually stung just now was..." Usually it is simpler and softer than the accusation on the tip of your tongue.',
          },
          {
            heading: 'Notice what worked last time',
            body: 'Most people track what went wrong and forget the small choices that actually lowered the temperature. Writing down one move that helped gives you something real to repeat next time.',
          },
        ],
      },
    ],
    relatedSlugs: [
      'why-i-get-defensive-when-criticised',
      'how-to-reconnect-after-an-argument',
    ],
  },
  {
    slug: 'why-i-shut-down-during-arguments',
    title: 'Why do I shut down during arguments?',
    description:
      'What happens when your mind goes blank or you walk away mid-disagreement, ' +
      'why silence often gets misread as indifference, and how to pause without disappearing.',
    category: 'Emotional overwhelm',
    readingTime: '5 min read',
    publishedDate: '2026-12-12',
    photoId: 'pause',
    shareQuote:
      'Going quiet during an argument often feels like keeping the peace, yet from the other side of the room it can look like walking away from the relationship.',
    safetyRelevant: true,
    intro:
      'A conversation turns sharp, your chest tightens, and suddenly the words disappear. You either stare at the floor, give one-word answers, or leave the room because staying feels unbearable. Later, you wish you had said ten calm things that simply were not reachable in the moment.',
    sections: [
      {
        heading: 'Shutting down is usually overload, not apathy',
        paragraphs: [
          'When tension climbs faster than you can process it, your nervous system tries to cap the heat. Going quiet is often an honest attempt not to say something cruel or make an already hard night worse.',
          'The problem is that your partner cannot see the overload happening inside you. They only see the silence, which is painfully easy to read as coldness, stubbornness, or not caring enough to stay in the room.',
        ],
      },
      {
        heading: 'Why silence makes the other person push harder',
        paragraphs: [
          'If your partner already worries about being dismissed or left hanging, an unexplained shutdown confirms their worst fear. They raise their voice or ask faster questions trying to reach you, which floods you further and pulls you even deeper behind the wall.',
        ],
        subpoints: [
          {
            heading: 'The hidden cost of fading out',
            body: 'When a disagreement simply ends because you went quiet and nobody brings it up again, the surface looks peaceful while distance quietly settles in.',
          },
          {
            heading: 'Knowing the difference between a pause and avoidance',
            body: 'Avoidance leaves the room with no return time. A deliberate pause names that you care and says clearly when you are coming back.',
          },
        ],
      },
      {
        heading: 'How to take a pause without abandoning the conversation',
        paragraphs: [
          'The smallest skill that changes shutting down is learning one short sentence you can say while you still have twenty percent of your calm left.',
        ],
        subpoints: [
          {
            heading: 'Signal the pause out loud',
            body: 'Try: "I care about this and I am starting to shut down. Give me twenty minutes to clear my head, and I will come back to talk properly."',
          },
          {
            heading: 'Use the break to settle, not rehearse a courtroom speech',
            body: 'Step away from your phone, breathe slowly, and write down one sentence about what you actually feel underneath the overwhelm.',
          },
          {
            heading: 'Keep your word and return',
            body: 'Coming back when you said you would is what teaches the other person that your pause is safe rather than a disappearing act.',
          },
        ],
      },
    ],
    relatedSlugs: [
      'why-we-keep-having-the-same-arguments',
      'how-to-reconnect-after-an-argument',
    ],
  },
  {
    slug: 'why-i-get-defensive-when-criticised',
    title: 'Why do I get defensive when criticised?',
    description:
      'Why constructive feedback from someone close can feel like an attack, ' +
      'how defensiveness hijacks the conversation, and practical ways to slow the reflex down.',
    category: 'In the moment',
    readingTime: '5 min read',
    publishedDate: '2026-12-12',
    photoId: 'reflection',
    shareQuote:
      'Defensiveness is rarely about refusing to care. It is usually the reflex of trying to prove you are still a good person while feeling cornered.',
    safetyRelevant: false,
    intro:
      'Your partner mentions one small thing that bothered them, and before they even finish the sentence you are already explaining your reasons, pointing out what they did last week, or insisting they misunderstood your intention. Ten minutes later you are arguing about tone instead of the small thing they originally raised.',
    sections: [
      {
        heading: 'Why feedback from someone you love stings twice as hard',
        paragraphs: [
          'When a colleague points out a mistake, it touches your work. When a partner raises a frustration, it often hits closer to home: you hear "you are failing me" even if all they meant was "I felt alone tonight."',
          'Defensiveness steps in quickly to protect your self-respect. Explaining your intention feels logical to you, because from inside your head you genuinely did not mean to hurt them.',
        ],
      },
      {
        heading: 'What your partner hears when you jump straight to explaining',
        paragraphs: [
          'Even when every fact in your explanation is true, leading with it sends an accidental message: "Your hurt does not make sense because my intention was good." Once the other person feels unheard, they either repeat the complaint louder or give up trying to talk to you altogether.',
        ],
        subpoints: [
          {
            heading: 'Intention and impact can both be true',
            body: 'You can have meant zero harm while still acknowledging that what happened landed painfully. Holding both truths at once removes the need to put yourself on trial.',
          },
          {
            heading: 'The ten-second window',
            body: 'The defensive reflex fires fastest in the first ten seconds. Buying yourself three breaths before answering is often enough to choose curiosity over courtroom defence.',
          },
        ],
      },
      {
        heading: 'Practical swaps for the next time you feel criticised',
        paragraphs: [
          'You do not have to agree with every accusation to stay steady. You only need to separate listening from surrendering.',
        ],
        subpoints: [
          {
            heading: 'Find the ten percent that is true',
            body: 'Instead of countering the whole sentence, start with the piece you can own: "You are right that I was distracted on my phone while you were talking."',
          },
          {
            heading: 'Ask one clarifying question first',
            body: 'Try: "Can you tell me which part felt hardest for you?" Curiosity lowers the temperature faster than almost any explanation.',
          },
          {
            heading: 'Share your side second, not first',
            body: 'Once the other person feels heard, they have far more room to hear your context without treating it as an excuse.',
          },
        ],
      },
    ],
    relatedSlugs: [
      'express-needs-without-starting-an-argument',
      'why-we-keep-having-the-same-arguments',
    ],
  },
  {
    slug: 'express-needs-without-starting-an-argument',
    title: 'How to express your needs without starting an argument',
    description:
      'How to bring up something that matters without triggering defensiveness, ' +
      'using concrete requests, calmer timing, and honest wording.',
    category: 'Clear communication',
    readingTime: '5 min read',
    publishedDate: '2026-12-12',
    photoId: 'heroCouple',
    shareQuote:
      'Most people wait until they are exhausted to ask for what they need, which is why a simple request comes out sounding like a verdict.',
    safetyRelevant: true,
    intro:
      'You hold something in all week because you do not want to ruin a good evening. By Friday, one small moment tips the cup over, and what started as a simple need comes out sharp, sweeping, and loaded with three weeks of frustration.',
    sections: [
      {
        heading: 'Why needs often sound like criticism',
        paragraphs: [
          'When we wait too long to speak up, we stop asking for what we want and start describing what the other person is doing wrong. Sentences that begin with "You never" or "You always" pull the listener straight into self-defence before they even hear what you actually need.',
          'Behind almost every complaint sits a quiet, specific wish: wanting help without asking twice, wanting twenty uninterrupted minutes together, or wanting reassurance after a hard week.',
        ],
      },
      {
        heading: 'A four-part shape that stays calm and concrete',
        paragraphs: [
          'You do not need scripted clinical language. A plain sentence that names one moment, one feeling, and one doable request is much easier for someone to receive.',
        ],
        subpoints: [
          {
            heading: 'Pick the right moment, not the rushed one',
            body: 'Bringing up a recurring need late at night, over text, or while walking out the door almost guarantees a defensive reply. Ask for ten quiet minutes when neither of you is stretched thin.',
          },
          {
            heading: 'Describe one specific observation',
            body: 'Anchor on what happened rather than motive: "When plans changed at the last minute this week..." instead of "You do not respect my time."',
          },
          {
            heading: 'Make a clear, positive request',
            body: 'Tell them what would help going forward: "Could we check in by midday if the evening looks tight?" A clear request gives someone a way to succeed.',
          },
        ],
      },
      {
        heading: 'When speaking up still feels risky',
        paragraphs: [
          'Even the clearest phrasing cannot control how another person responds every time. If they bristle at first, you can stay grounded without matching their tone: "I am not trying to attack you, I just want us to work better on this."',
          'If expressing ordinary needs regularly leads to threats, intimidation, or fear of retaliation, the problem is safety rather than phrasing, and free confidential support is available.',
        ],
      },
    ],
    relatedSlugs: [
      'why-i-get-defensive-when-criticised',
      'how-to-reconnect-after-an-argument',
    ],
  },
  {
    slug: 'how-to-reconnect-after-an-argument',
    title: 'How do I reconnect after an argument?',
    description:
      'How to move past the quiet awkward distance after a disagreement without ' +
      'sweeping it under the rug or starting the same argument all over again.',
    category: 'Repair and reconnection',
    readingTime: '5 min read',
    publishedDate: '2026-12-12',
    photoId: 'reconnection',
    shareQuote:
      'How a disagreement ends shapes a relationship far more than how loud it got in the middle.',
    safetyRelevant: false,
    intro:
      'The shouting or tension has stopped, yet the house feels heavy. You are passing each other in the kitchen talking politely about groceries, pretending nothing happened while both of you still feel bruised. Bringing it back up feels risky, yet leaving it untouched quietly builds distance.',
    sections: [
      {
        heading: 'Why pretending it never happened leaves a mark',
        paragraphs: [
          'After a hard disagreement, relief is tempting. Neither of you wants to reopen a bruise, so you move on to ordinary errands and hope the awkwardness fades by tomorrow.',
          'Occasionally it does. More often, an unrepaired disagreement leaves two separate stories sitting in the room. Next time a small friction shows up, the unfinished feeling from this one returns straight away.',
        ],
      },
      {
        heading: 'Repair is not the same as deciding who won',
        paragraphs: [
          'Many couples avoid repair because they think talking it through means proving who was right and waiting for a full confession. Real reconnection works better when you lower the stakes: the goal is understanding what happened between you, not winning a verdict.',
        ],
        subpoints: [
          {
            heading: 'Own your piece without waiting for theirs first',
            body: 'A clean opening lowers everyone’s guard: "I did not like how sharply I spoke last night. Even though I was frustrated, I want to handle that better."',
          },
          {
            heading: 'Separate what happened from what it felt like',
            body: 'Give each side three calm minutes to answer one question: "What was the hardest moment in that conversation for you?"',
          },
        ],
      },
      {
        heading: 'Three gentle openings to break the ice today',
        paragraphs: [
          'You do not need a ninety-minute debrief to reconnect. One honest sentence often opens the door.',
        ],
        subpoints: [
          {
            heading: 'The warm reset',
            body: '"I hate feeling distant from you after yesterday. Can we talk for ten minutes later when we are both rested?"',
          },
          {
            heading: 'The small accountability line',
            body: '"I got defensive when you brought that up. I am ready to listen properly now if you still want to tell me."',
          },
          {
            heading: 'The forward-looking agreement',
            body: '"Next time this starts getting heated, what is one small thing either of us can say so we pause before it escalates?"',
          },
        ],
      },
    ],
    relatedSlugs: [
      'why-we-keep-having-the-same-arguments',
      'why-i-shut-down-during-arguments',
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}

export function getRelatedGuides(guide: Guide): Guide[] {
  return guide.relatedSlugs
    .map((slug) => getGuide(slug))
    .filter((g): g is Guide => Boolean(g))
}
