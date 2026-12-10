import assert from 'node:assert/strict'
import test from 'node:test'
import {
  MAX_SELECTIONS,
  answersSchema,
  emailSchema,
  followUpSchema,
  sectionPayloadSchema,
} from '../src/lib/validation'
import { allQuestions, sections } from '../src/lib/questions'

/**
 * Negative and security boundary unit tests for server-side validation schemas.
 * Ensures client-side constraints are strictly re-enforced on the server.
 */

test('rejects smuggled option text that is not on the research instrument', () => {
  const closedQuestion = allQuestions.find((q) => q.options && q.options.length > 0)!
  const result = answersSchema.safeParse({
    [closedQuestion.id]: 'Injected option not on the instrument',
  })
  assert.equal(result.success, false)
})

test('rejects selections that exceed a question maximum limit', () => {
  const [questionId, limit] = Object.entries(MAX_SELECTIONS)[0]
  const question = allQuestions.find((q) => q.id === questionId)!
  assert.ok(question.options && question.options.length > limit)

  const overLimit = question.options.slice(0, limit + 1)
  const result = answersSchema.safeParse({ [questionId]: overLimit })
  assert.equal(result.success, false)
})

test('rejects unexpected keys, prototype keys, and non-string _other values', () => {
  assert.equal(answersSchema.safeParse({ invalid_key: 'x' }).success, false)
  assert.equal(answersSchema.safeParse({ constructor: 'x' }).success, false)

  const firstId = allQuestions[0].id
  assert.equal(
    answersSchema.safeParse({ [`${firstId}_other`]: ['not', 'a', 'string'] }).success,
    false,
  )
})

test('rejects oversized free text, oversized honeypot, and out-of-range section index', () => {
  const textQuestion = allQuestions.find((q) => !q.options)!
  assert.equal(
    answersSchema.safeParse({ [textQuestion.id]: 'a'.repeat(5001) }).success,
    false,
  )

  assert.equal(
    sectionPayloadSchema.safeParse({
      sectionIndex: -1,
      answers: {},
    }).success,
    false,
  )

  assert.equal(
    sectionPayloadSchema.safeParse({
      sectionIndex: sections.length + 1,
      answers: {},
    }).success,
    false,
  )

  assert.equal(
    sectionPayloadSchema.safeParse({
      sectionIndex: 1,
      answers: {},
      honeypot: 'x'.repeat(201),
    }).success,
    false,
  )
})

test('email and follow-up schemas reject malformed and adversarial values', () => {
  for (const bad of [
    '',
    'not-an-email',
    '<script>alert(1)</script>@example.com',
    `${'a'.repeat(315)}@example.com`,
  ]) {
    assert.equal(emailSchema.safeParse(bad).success, false, `accepted bad email: ${bad}`)
  }

  assert.equal(emailSchema.safeParse('hello@koos-ayo.com').success, true)
  assert.equal(followUpSchema.safeParse('yes').success, true)
  assert.equal(followUpSchema.safeParse('maybe').success, true)
  assert.equal(followUpSchema.safeParse('no').success, false)
  assert.equal(followUpSchema.safeParse('admin').success, false)
})
