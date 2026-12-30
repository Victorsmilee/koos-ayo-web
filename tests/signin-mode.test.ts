import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { APP_MODE_CREATE, APP_MODE_LOGIN, APP_MODE_PARAM } from '../src/lib/nav'
import { appSignInHref, LOCALES } from '../src/lib/i18n'
import { getQuizDictionary } from '../src/lib/locales/quiz'

// Product Owner, 30 Dec 2026: someone new meets "Create your account" in the
// app first, not "Welcome back", and "Create an account" on the pattern
// check result is a link.

test('the names match what the app reads', () => {
  // apps/app/src/lib/signin-mode.ts in the private repository.
  assert.equal(APP_MODE_PARAM, 'mode')
  assert.equal(APP_MODE_CREATE, 'create')
  assert.equal(APP_MODE_LOGIN, 'login')
})

test('in every language the linked words are really in the sentence', () => {
  // The sentence is not reworded: the link is found inside it. If a
  // translation changes and the words go, this fails rather than the link
  // silently disappearing.
  for (const locale of LOCALES) {
    const ui = getQuizDictionary(locale).ui
    assert.ok(ui.savePatternBody.includes(ui.savePatternBodyLink), `${locale}: "${ui.savePatternBodyLink}" not in the sentence`)
  }
})

test('appSignInHref can open either door, and says nothing when not asked', () => {
  assert.match(appSignInHref('en', { mode: 'create' }), /[?&]mode=create(&|$)/)
  assert.doesNotMatch(appSignInHref('en'), /mode=/)
})

test('every sign-up link on the result names its door', () => {
  const quiz = readFileSync(join(__dirname, '..', 'src/app/your-pattern/quiz-client.tsx'), 'utf8')
  assert.doesNotMatch(quiz, /href=\{signInHref\}/, 'a link with no door opens on Welcome back')
  assert.match(quiz, /href=\{fromApp \? loginHref : createHref\}/)
  assert.match(quiz, /href=\{loginHref\}/)
  for (const f of ['src/app/products/page.tsx', 'src/app/products/[slug]/page.tsx']) {
    assert.match(readFileSync(join(__dirname, '..', f), 'utf8'), /appSignInHref\(locale, \{ mode: 'create' \}\)/, f)
  }
})
