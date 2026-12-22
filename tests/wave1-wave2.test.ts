import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PATTERN_QUIZ_QUESTIONS } from '../src/lib/pattern-quiz'
import { GUIDES, getGuide, getRelatedGuides } from '../src/lib/guides'
import { EVENTS } from '../src/lib/events'
import {
  PATHS,
  PATTERN_PROFILES,
  QUIZ,
  SOLO_STATUSES,
  resultPath,
  secondaryTendency,
  whyYouGotThis,
  type PathId,
} from '../src/lib/quiz'
import { PHOTOS } from '../src/lib/photos'

test('every PathId has a complete 4-block non-diagnostic PatternProfile', () => {
  for (const id of Object.keys(PATHS) as PathId[]) {
    const profile = PATTERN_PROFILES[id]
    assert.ok(profile, `missing PATTERN_PROFILES entry for ${id}`)
    assert.ok(profile.label.length > 10, `${id} label too short`)
    assert.ok(profile.looksLike.length > 30, `${id} looksLike too short`)
    assert.ok(profile.triggers.length > 20, `${id} triggers too short`)
    assert.ok(profile.conversationImpact.length > 30, `${id} conversationImpact too short`)
    assert.ok(profile.weeklyAdjustment.length > 30, `${id} weeklyAdjustment too short`)
    // Keep profile copy partner-agnostic so solo results never mention "your partner".
    const joined = [
      profile.label,
      profile.secondarySummary,
      profile.looksLike,
      profile.triggers,
      profile.conversationImpact,
      profile.weeklyAdjustment,
    ].join(' ')
    assert.ok(!/\byour partner\b/i.test(joined), `${id} profile mentions "your partner"`)
  }
})

test('secondaryTendency always returns a valid PathId distinct from primary', () => {
  const cases = [
    {},
    { status: [SOLO_STATUSES[0]], soloReaction: ['Went quiet, or walked away'] },
    {
      status: [QUIZ[0].options[0]],
      reaction: ['Answer straight away, sometimes heated'],
      repair: ['It is never mentioned again'],
    },
    {
      status: [QUIZ[0].options[1]],
      when: ['Before I send a message I might regret'],
      challenge: ['The same thing happening again and again'],
    },
  ]
  for (const answers of cases) {
    const primary = resultPath(answers)
    const secondary = secondaryTendency(answers, primary)
    assert.ok(secondary in PATHS, `invalid secondary ${secondary}`)
    assert.notEqual(secondary, primary, 'secondary tendency must differ from primary')
  }
})

test('whyYouGotThis ties directly to answers and stays partner-free on solo path', () => {
  /*
   * Rewritten on 22 Dec 2026: the reasons used to be read off `reaction`,
   * `trigger` and `repair` and are now drawn from the scenarios' own
   * reasonSnippet. What the test protects is unchanged, and it is the
   * difference between a result and a horoscope: the page must be able to say
   * WHY, in words traceable to something the person actually tapped.
   */
  const answer = (pattern: string) => {
    const out: Record<string, string[]> = {}
    for (const q of PATTERN_QUIZ_QUESTIONS) {
      const option = q.options.find((o) => o.pattern === pattern) ?? q.options[0]
      out[q.id] = [option.label]
    }
    return out
  }

  const partnered = whyYouGotThis(
    { status: [QUIZ[0].options[1]], ...answer('protective_withdrawal') },
    'twoTruths',
  )
  assert.ok(partnered.length >= 2, `only ${partnered.length} reasons given`)

  /* Every reason must come from an option the person could have tapped. */
  const snippets = new Set(
    PATTERN_QUIZ_QUESTIONS.flatMap((q) => q.options.map((o) => o.reasonSnippet)),
  )
  assert.ok(
    partnered.some((line) => [...snippets].some((snip) => line.includes(snip))),
    'no reason traces back to an answer',
  )

  const solo = whyYouGotThis(
    { status: [SOLO_STATUSES[0]], ...answer('protective_withdrawal') },
    'twoTruths',
  )
  assert.ok(solo.length >= 2)
  for (const line of solo) {
    assert.ok(!/\byour partner\b/i.test(line), `solo explanation mentions your partner: ${line}`)
    assert.ok(!/\b(we|our)\b/i.test(line), `solo explanation says we: ${line}`)
  }
})

test('all 5 starter guides have unique slugs, unique descriptions, valid photos, and valid related links', () => {
  assert.equal(GUIDES.length, 5)
  const slugs = new Set<string>()
  const descriptions = new Set<string>()
  const banned = /\b(toxic|narcissist|gaslighting|disorder|spouse|fix your relationship|save your marriage)\b/i

  for (const guide of GUIDES) {
    assert.ok(!slugs.has(guide.slug), `duplicate slug: ${guide.slug}`)
    slugs.add(guide.slug)
    assert.ok(!descriptions.has(guide.description), `duplicate description: ${guide.slug}`)
    descriptions.add(guide.description)
    assert.ok(guide.photoId in PHOTOS, `${guide.slug} references missing photo ${guide.photoId}`)
    assert.ok(getGuide(guide.slug) === guide)
    assert.ok(getRelatedGuides(guide).length >= 2, `${guide.slug} needs related guides`)

    const fullText = [
      guide.title,
      guide.description,
      guide.intro,
      guide.shareQuote,
      ...guide.sections.flatMap((s) => [
        s.heading,
        ...s.paragraphs,
        ...(s.subpoints ?? []).flatMap((sp) => [sp.heading, sp.body]),
      ]),
    ].join(' ')
    assert.ok(!banned.test(fullText), `${guide.slug} contains banned voice term`)
    assert.ok(!fullText.includes('!'), `${guide.slug} contains an exclamation mark`)
    assert.ok(!fullText.includes('\u2014'), `${guide.slug} contains an em dash`)
  }
})

test('privacy-first funnel event registry includes Wave 1 and Wave 2 events', () => {
  assert.equal(EVENTS.articleRead, 'article_read')
  assert.equal(EVENTS.privacyViewed, 'privacy_viewed')
  assert.equal(EVENTS.quizFeedbackSubmitted, 'quiz_feedback_submitted')
  assert.equal(EVENTS.therapistInterestSubmitted, 'therapist_interest_submitted')
})
