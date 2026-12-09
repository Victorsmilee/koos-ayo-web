'use client'

import { track } from '@vercel/analytics'

/**
 * The only events this site sends, and the only shape they can take.
 *
 * WHY A CLOSED LIST RATHER THAN track() AT CALL SITES
 * The hard rule is that relationship content, survey answers and email
 * addresses never reach analytics. A free `track(name, props)` scattered
 * through components is one careless object spread away from breaking it, and
 * nothing would fail: the data would simply arrive at Vercel and stay there.
 *
 * So every event is declared here, takes no caller-supplied payload beyond a
 * variant id and a question NUMBER, and a test asserts that no component
 * imports `@vercel/analytics` directly.
 *
 * WHAT IS DELIBERATELY NOT HERE
 * - Which option somebody chose. That is the answer.
 * - Which result path they got. That is derived from their answers.
 * - Anything typed. There is no free text in the quiz, and this keeps it so.
 *
 * A question number is the furthest this goes: "they stopped at 7" is what
 * drop-off means and it says nothing about the person.
 */

type Variant = 'a' | 'b'

export const EVENTS = {
  homeCtaClicked: 'home_cta_clicked',
  quizStarted: 'quiz_started',
  quizCompleted: 'quiz_completed',
  quizAbandoned: 'quiz_abandoned',
  resultsViewed: 'results_viewed',
  signInCtaClicked: 'signin_cta_clicked',
  surveyLinkClicked: 'survey_link_clicked',
} as const

export function homeCtaClicked(variant: Variant, placement: string) {
  track(EVENTS.homeCtaClicked, { variant, placement })
}

export function quizStarted(variant: Variant) {
  track(EVENTS.quizStarted, { variant })
}

/** `questions` is how many were on their path, not which they answered. */
export function quizCompleted(questions: number) {
  track(EVENTS.quizCompleted, { questions })
}

/** `stoppedAt` is a question NUMBER. Never an answer. */
export function quizAbandoned(stoppedAt: number) {
  track(EVENTS.quizAbandoned, { stoppedAt })
}

export function resultsViewed() {
  track(EVENTS.resultsViewed)
}

export function signInCtaClicked(from: 'result' | 'header' | 'footer') {
  track(EVENTS.signInCtaClicked, { from })
}

export function surveyLinkClicked() {
  track(EVENTS.surveyLinkClicked)
}
