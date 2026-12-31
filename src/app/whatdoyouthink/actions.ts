'use server'

import { cookies } from 'next/headers'
import { TABLES, getSupabase } from '@/lib/supabase-server'
import { logSaveFailure } from '@/lib/save-failure'
import { allowSurveyEmailSave } from '@/lib/survey-rate-limit'
import {
  answersSchema,
  emailSchema,
  followUpSchema,
  sectionPayloadSchema,
} from '@/lib/validation'
import { EMAIL_QUESTION_ID, SURVEY_VERSION, sections } from '@/lib/questions'
import {
  COOKIE_MAX_AGE_SECONDS,
  RESPONSE_COOKIE,
  SURVEY_PATH,
} from '@/lib/response-cookie'

/**
 * Server Actions for the research survey.
 *
 * PROGRESSIVE SAVE
 *   The response row is created when the respondent finishes the first section
 *   and updated as they go, so an abandoned survey still tells us where people
 *   stop. Consent is taken at Q1 before anything is written, so partial rows
 *   are consented. The privacy notice says partial answers are kept.
 *
 * THE ROW ID NEVER REACHES THE BROWSER
 *   It lives in an httpOnly cookie. A respondent cannot read or alter it from
 *   the page, and it is the only cookie this route sets, strictly necessary,
 *   therefore exempt from consent-banner requirements.
 *
 * TWO TABLES, NEVER JOINED
 *   An email goes to the contacts table and nowhere else. The email answer is
 *   stripped from
 *   the answers payload defensively on every single write, regardless of what
 *   the client sent.
 *
 * LOGGING
 *   No answer text, no email, and no payload is ever logged, not to the
 *   console, not to an error reporter. Only the shape of a failure is recorded.
 */

const MIN_ELAPSED_MS = 15_000 // nobody answers this many questions faster

export interface ActionResult {
  ok: boolean
  message?: string
}

const GENERIC_ERROR =
  "Sorry, that didn't save. Please check your connection and try again."

/**
 * Remove the email answer before anything is written to the answers table.
 *
 * The id comes from the instrument rather than being written here. It used to
 * be the literal 'q35', in this file and again in survey-client.tsx, so a
 * renumbered instrument would have left both pointing at the wrong question and
 * quietly written respondents' email addresses into the answers table. That is
 * the one thing the privacy notice promises cannot happen.
 */
function stripEmail(answers: Record<string, unknown>): Record<string, unknown> {
  const rest = { ...answers }
  delete rest[EMAIL_QUESTION_ID]
  delete rest[`${EMAIL_QUESTION_ID}_other`]
  return rest
}

/**
 * Merge a section's answers into whatever the row already holds.
 *
 * The update used to assign `answers: payload` outright, which meant any
 * partial payload truncated the row. That is exactly what a refresh produced:
 * state reset to empty, the next save wrote one section, and every earlier
 * section was deleted from the database. Merging makes a short payload
 * incapable of destroying data even if the client is wrong.
 */
async function mergeWithSaved(
  id: string,
  payload: Record<string, unknown>,
): Promise<{ answers: Record<string, unknown>; lastSection: number } | null> {
  const { data, error } = await getSupabase()
    .from(TABLES.responses)
    .select('answers, last_section')
    .eq('id', id)
    .maybeSingle()

  if (error) {
    logSaveFailure('merge-saved', error)
    return null
  }
  return {
    answers: { ...((data?.answers as Record<string, unknown>) ?? {}), ...payload },
    lastSection: data?.last_section ?? 0,
  }
}

async function readResponseId(): Promise<string | null> {
  const store = await cookies()
  return store.get(RESPONSE_COOKIE)?.value ?? null
}

async function writeResponseId(id: string): Promise<void> {
  const store = await cookies()
  store.set(RESPONSE_COOKIE, id, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: SURVEY_PATH,
    maxAge: COOKIE_MAX_AGE_SECONDS,
  })
}

/**
 * Save progress at the end of a section. Creates the row on first call.
 * Called on every Next, so it must be cheap and must never block the UI on
 * failure, a save error is reported but the respondent keeps their answers
 * client-side and can continue.
 */
export async function saveSection(input: unknown): Promise<ActionResult> {
  const parsed = sectionPayloadSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, message: GENERIC_ERROR }
  }

  const { sectionIndex, answers, honeypot } = parsed.data

  // Bot: pretend everything worked, write nothing.
  if (honeypot && honeypot.trim().length > 0) {
    return { ok: true }
  }

  const payload = stripEmail(answers)

  try {
    const supabase = getSupabase()
    const existingId = await readResponseId()

    if (existingId) {
      const merged = await mergeWithSaved(existingId, payload)
      if (!merged) return { ok: false, message: GENERIC_ERROR }

      const { error } = await supabase
        .from(TABLES.responses)
        .update({
          answers: merged.answers,
          // The furthest section reached, never the most recent one saved.
          // Going Back and re-saving must not make drop-off look shallower
          // than it was.
          last_section: Math.max(sectionIndex, merged.lastSection),
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingId)
      // NOTE: no .select() chained. With RLS on and no policies, asking
      // PostgREST to return the row would fail with 42501.

      if (error) {
        logSaveFailure('save-section', error)
        return { ok: false, message: GENERIC_ERROR }
      }
      return { ok: true }
    }

    const id = crypto.randomUUID()
    const { error } = await supabase.from(TABLES.responses).insert({
      id,
      survey_version: SURVEY_VERSION,
      answers: payload,
      last_section: sectionIndex,
      completed: false,
    })

    if (error) {
      logSaveFailure('save-section', error)
      return { ok: false, message: GENERIC_ERROR }
    }

    await writeResponseId(id)
    return { ok: true }
  } catch (error) {
    // The cause is never logged, only its shape. See save-failure.ts.
    logSaveFailure('save-section', error)
    return { ok: false, message: GENERIC_ERROR }
  }
}

/**
 * Final submit. Marks the response complete and, separately, stores the
 * follow-up email if one was given.
 */
export async function submitSurvey(input: unknown): Promise<ActionResult> {
  const parsed = sectionPayloadSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, message: GENERIC_ERROR }
  }

  const { answers, honeypot, startedAt } = parsed.data

  if (honeypot && honeypot.trim().length > 0) {
    return { ok: true }
  }

  if (startedAt && Date.now() - startedAt < MIN_ELAPSED_MS) {
    return { ok: true }
  }

  const payload = stripEmail(answers)

  try {
    const supabase = getSupabase()
    const existingId = await readResponseId()
    const id = existingId ?? crypto.randomUUID()

    if (existingId) {
      const merged = await mergeWithSaved(existingId, payload)
      if (!merged) return { ok: false, message: GENERIC_ERROR }

      const { error } = await supabase
        .from(TABLES.responses)
        .update({
          answers: merged.answers,
          completed: true,
          last_section: sections.length,
          updated_at: new Date().toISOString(),
        })
        .eq('id', existingId)
      if (error) {
        logSaveFailure('submit-survey', error)
        return { ok: false, message: GENERIC_ERROR }
      }
    } else {
      const { error } = await supabase.from(TABLES.responses).insert({
        id,
        survey_version: SURVEY_VERSION,
        answers: payload,
        completed: true,
        last_section: sections.length,
      })
      if (error) {
        logSaveFailure('submit-survey', error)
        return { ok: false, message: GENERIC_ERROR }
      }
      await writeResponseId(id)
    }

    return { ok: true }
  } catch (error) {
    logSaveFailure('submit-survey', error)
    return { ok: false, message: GENERIC_ERROR }
  }
}

/**
 * Store a follow-up email. Separate call, separate table, no response id, and
 * a DATE rather than a timestamp, so a row here cannot be matched to an
 * answer row by submission time.
 */
export async function saveEmail(
  rawEmail: unknown,
  rawFollowUp: unknown,
): Promise<ActionResult> {
  const email = emailSchema.safeParse(rawEmail)
  if (!email.success) {
    return { ok: false, message: 'That email address does not look right.' }
  }

  if (!allowSurveyEmailSave(email.data)) {
    // Looks identical to success: nothing to learn from the difference, and
    // the respondent's answers are already saved regardless of this step.
    return { ok: true }
  }

  const followUp = followUpSchema.safeParse(
    typeof rawFollowUp === 'string' ? rawFollowUp.toLowerCase() : rawFollowUp,
  )
  if (!followUp.success) {
    return { ok: false, message: GENERIC_ERROR }
  }

  try {
    const supabase = getSupabase()
    const { error } = await supabase.from(TABLES.contacts).insert({
      email: email.data,
      follow_up: followUp.data,
    })
    if (error) {
      logSaveFailure('save-email', error)
      return { ok: false, message: GENERIC_ERROR }
    }
    return { ok: true }
  } catch (error) {
    logSaveFailure('save-email', error)
    return { ok: false, message: GENERIC_ERROR }
  }
}

