import { test } from 'node:test'
import assert from 'node:assert/strict'
import { allowSurveyEmailSave } from '../src/lib/survey-rate-limit'

/*
 * Audit F-32 / INF-36, 30 Dec 2026: saveEmail had no limit, so the same
 * address could be inserted into the contacts table without end.
 */
test('the same address is capped within the window, a different one is not', () => {
  const email = `rate-limit-${crypto.randomUUID()}@example.com`
  const other = `rate-limit-${crypto.randomUUID()}@example.com`

  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(email), false, 'a fourth save in the window is refused')
  assert.equal(allowSurveyEmailSave(email), false)

  assert.equal(allowSurveyEmailSave(other), true, 'a different address is unaffected')
})

test('matching is case and whitespace insensitive, so it cannot be dodged by casing', () => {
  const email = `Rate-Limit-${crypto.randomUUID()}@Example.com`
  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(email), true)
  assert.equal(allowSurveyEmailSave(`  ${email.toLowerCase()}  `), false)
})
