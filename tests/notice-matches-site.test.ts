import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { LOCALE_COOKIE } from '../src/lib/i18n'
import { QUIZ_COOKIE } from '../src/lib/quiz-cookie'

/**
 * The published notice says what the site actually does, 23 Dec 2026.
 *
 * It said "there are no other cookies on this site" while the site set three
 * more, and "no analytics on the quiz page" while the quiz sent events. A
 * regulator compares the notice against the site; so does this.
 */

const notice = readFileSync('src/app/privacy/page.tsx', 'utf8')

test('the notice names every cookie the code sets', () => {
  for (const name of [LOCALE_COOKIE, QUIZ_COOKIE]) {
    assert.ok(notice.includes(name), `the notice does not name ${name}`)
  }
  assert.doesNotMatch(notice, /no other cookies on\s+this site/i)
})

test('the notice does not describe the retired split-test cookie as current', () => {
  // koos-exp was removed on 24 Dec 2026. Naming it as something the site
  // still sets would be the same mismatch in the other direction.
  assert.doesNotMatch(notice, /koos-exp<\/strong>\s+remembers/)
  assert.doesNotMatch(notice, /kept in the\{' '\}\s*<strong className="font-semibold">koos-exp/)
})

test('the quiz never promises "no tracking" while it sends events', () => {
  const quiz = readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8')
  const sendsEvents = /from '@\/lib\/events'/.test(quiz)
  if (sendsEvents) {
    assert.doesNotMatch(quiz, /no tracking/i)
    assert.doesNotMatch(notice, /no analytics and no advertising\s+pixels on the quiz page/i)
  }
})
