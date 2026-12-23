import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { LOCALES, localePath } from '../src/lib/i18n'
import { QUIZ_COOKIE_PATH } from '../src/lib/quiz-cookie'

/**
 * The quiz cookie must reach every URL the quiz is served at, 23 Dec 2026.
 *
 * It was scoped to '/your-pattern' while the quiz only renders at
 * '/<locale>/your-pattern', so the browser never sent it back: every save
 * inserted a new row and a refresh lost the answers. RFC 6265 section 5.1.4
 * path-match, implemented here rather than assumed.
 */
function pathMatches(requestPath: string, cookiePath: string): boolean {
  if (requestPath === cookiePath) return true
  if (!requestPath.startsWith(cookiePath)) return false
  return cookiePath.endsWith('/') || requestPath[cookiePath.length] === '/'
}

test('the quiz cookie is sent to the quiz in every language', () => {
  for (const locale of LOCALES) {
    const served = localePath(locale, '/your-pattern')
    assert.ok(pathMatches(served, QUIZ_COOKIE_PATH), `${served} never receives a cookie scoped to ${QUIZ_COOKIE_PATH}`)
  }
})

test('the server action uses the shared path, not a literal of its own', () => {
  const actions = readFileSync('src/app/your-pattern/actions.ts', 'utf8')
  assert.match(actions, /QUIZ_COOKIE_PATH/)
  assert.doesNotMatch(actions, /path:\s*'\//, 'a literal cookie path is how this broke')
})
