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
 * drop-off means and it says nothing about the person. Nothing raised that
 * event until 30 Dec 2026, though the notice described it. A test now requires
 * a caller for every event here.
 */

type Variant = 'a' | 'b'
export type QuizFeedbackRating = 'yes' | 'partly' | 'not_really'
export type TherapistInterestRole = 'seeker' | 'therapist'
export type ReflectionTrack = 'partnered' | 'solo'
export type ReflectionStyle = 'questions' | 'steps' | 'conversation' | 'practical'
export type SafetyLinkSource = 'safety_mode' | 'wellbeing_check' | 'footer'
export type LanguageSwitchSource = 'header' | 'mobile' | 'banner' | 'quiz' | 'footer'

export const EVENTS = {
  homeCtaClicked: 'home_cta_clicked',
  articleRead: 'article_read',
  privacyViewed: 'privacy_viewed',
  quizStarted: 'quiz_started',
  quizCompleted: 'quiz_completed',
  quizAbandoned: 'quiz_abandoned',
  resultsViewed: 'results_viewed',
  quizFeedbackSubmitted: 'quiz_feedback_submitted',
  reflectionStarted: 'reflection_started',
  reflectionCompleted: 'reflection_completed',
  safetyResourcesOpened: 'safety_resources_opened',
  signInCtaClicked: 'signin_cta_clicked',
  therapistEmailOpened: 'therapist_email_opened',
  languageSelected: 'language_selected',
} as const

export function homeCtaClicked(variant: Variant, placement: string) {
  track(EVENTS.homeCtaClicked, { variant, placement })
}

/** `slug` is the public guide identifier only. Never user text. */
export function articleRead(slug: string) {
  track(EVENTS.articleRead, { slug })
}

export function privacyViewed() {
  track(EVENTS.privacyViewed)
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

/** Records only the three-point accuracy vote, never answers or pattern path. */
export function quizFeedbackSubmitted(rating: QuizFeedbackRating) {
  track(EVENTS.quizFeedbackSubmitted, { rating })
}

/** Records only track and coaching style for the optional client-side exercise, never user text. */
export function reflectionStarted(trackName: ReflectionTrack, style: ReflectionStyle) {
  track(EVENTS.reflectionStarted, { track: trackName, style })
}

/** Records only track and coaching style on exercise completion, never user text. */
export function reflectionCompleted(trackName: ReflectionTrack, style: ReflectionStyle) {
  track(EVENTS.reflectionCompleted, { track: trackName, style })
}

/** Records only which placement opened the safety page, never personal context. */
export function safetyResourcesOpened(source: SafetyLinkSource) {
  track(EVENTS.safetyResourcesOpened, { source })
}

export function signInCtaClicked(from: 'result' | 'header' | 'footer') {
  track(EVENTS.signInCtaClicked, { from })
}

/**
 * The person opened the prepared email. Whether they sent it is not something
 * this site can know, so the name does not claim it. Role only.
 */
export function therapistEmailOpened(role: TherapistInterestRole) {
  track(EVENTS.therapistEmailOpened, { role })
}

/** Records only the language code and UI placement, never user text or personal data. */
export function languageSelected(lang: string, source: LanguageSwitchSource) {
  track(EVENTS.languageSelected, { lang, source })
}
