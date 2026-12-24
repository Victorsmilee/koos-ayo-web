import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  EXPERIMENTS,
  VARIANTS,
  VARIANT_PARAM,
  assignVariant,
  variantFromParam,
} from '../src/lib/experiments'

function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? walk(join(dir, e.name))
      : /\.(ts|tsx)$/.test(e.name)
        ? [join(dir, e.name)]
        : [],
  )
}

const code = (src: string) =>
  src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')

test('assignment is close to even', () => {
  // The whole test rests on this. A biased split makes any result unreadable,
  // and a bias from Math.random on the edge would never announce itself.
  const counts = { a: 0, b: 0 }
  for (let i = 0; i < 4000; i++) counts[assignVariant()] += 1
  const skew = Math.abs(counts.a - counts.b) / 4000
  assert.ok(skew < 0.06, `split skewed by ${(skew * 100).toFixed(1)}%`)
})

test('a letter from the quiz link is kept, and rubbish is dropped', () => {
  // A URL is visitor-controlled. Only one of the two letters reaches a
  // database column; anything else is dropped, not stored.
  for (const v of VARIANTS) assert.equal(variantFromParam(v), v)
  for (const bad of [null, undefined, '', 'z', 'A', 'a,b', 'hero-headline:a']) {
    assert.equal(variantFromParam(bad), undefined, String(bad))
  }
  assert.equal(typeof EXPERIMENTS.heroHeadline.id, 'string')
})

test('the home page draws a variant per view and puts it on the quiz link', () => {
  // Product Owner decision, 24 Dec 2026: nothing stored on the device. So
  // the page must render per request (or every visitor sees one frozen
  // draw) and hand the letter on through the link rather than a cookie.
  const page = code(readFileSync('src/app/page.tsx', 'utf8'))
  assert.ok(page.includes('await connection()'), 'the page could be prerendered with one variant')
  assert.ok(page.includes('assignVariant()'))
  assert.ok(page.includes('VARIANT_PARAM'), 'the quiz link does not carry the letter')
  assert.ok(!page.includes('cookies()'), 'the page reads a cookie again')
  assert.equal(VARIANT_PARAM, 'v')
})

test('nothing in the site writes an experiment cookie', () => {
  // The literal lives in one constant, and the only write is the expiry.
  // The notice names it in prose to tell visitors it is gone; that is text,
  // not a write, and is checked against the record in notice-matches-site.
  const literal = [...walk('src'), 'middleware.ts']
    .filter((f) => f !== join('src', 'app', 'privacy', 'page.tsx'))
    .filter((f) => code(readFileSync(f, 'utf8')).includes("'koos-exp'"))
  assert.deepEqual(literal, [join('src', 'lib', 'experiments.ts')])
  const mw = code(readFileSync('middleware.ts', 'utf8'))
  const writes = mw.match(/cookies\.set\([^)]*\)/g) ?? []
  assert.deepEqual(writes, ["cookies.set(RETIRED_EXPERIMENT_COOKIE, '', { path: '/', maxAge: 0 })"])
})

test('the quiz records the headline that sent someone, not always "a"', () => {
  const quiz = code(readFileSync('src/app/your-pattern/quiz-client.tsx', 'utf8'))
  assert.ok(!quiz.includes("quizStarted('a')"), 'the quiz start is reported as "a" for everyone')
  assert.match(quiz, /saveProgress\(\{[^}]*variant/, 'the save does not carry the letter')
  assert.match(quiz, /complete\(\{[^}]*variant/, 'the completion does not carry the letter')
})

test('the survey is excluded from variant assignment', () => {
  // /whatdoyouthink publishes that it sets one strictly necessary cookie and
  // nothing else. An experiment cookie there breaks that sentence even if the
  // variant changes nothing on screen.
  const mw = code(readFileSync('middleware.ts', 'utf8'))
  assert.ok(mw.includes('whatdoyouthink'), 'the survey must be out of the matcher')
})

test('there is exactly one middleware file', () => {
  // Next.js runs middleware.ts at the project root OR src/middleware.ts, never
  // both: with two, one is silently ignored. The 13 Dec import carried locale
  // handling in src/middleware.ts while the survey exclusion lived at the root,
  // so keeping both would have dropped one of them without any error.
  assert.ok(existsSync('middleware.ts'), 'the root middleware must exist')
  assert.ok(
    !existsSync(join('src', 'middleware.ts')),
    'src/middleware.ts would make the root middleware dead code',
  )
})

test('the survey is excluded from analytics', () => {
  const a = readFileSync('src/components/analytics.tsx', 'utf8')
  assert.ok(a.includes('/whatdoyouthink'))
  assert.ok(code(a).includes('return null'), 'it must actually render nothing there')
})

test('only the events module may talk to the analytics vendor', () => {
  // A free track() at a call site is one object spread away from sending an
  // answer, and nothing would fail: the data would simply arrive and stay.
  const allowed = new Set([
    join('src', 'lib', 'events.ts'),
    join('src', 'components', 'analytics.tsx'),
  ])
  for (const file of walk('src')) {
    if (allowed.has(file)) continue
    assert.ok(
      !code(readFileSync(file, 'utf8')).includes('@vercel/analytics'),
      `${file} imports the analytics vendor directly; use lib/events.ts`,
    )
  }
})

test('no event can carry an answer, a result or an email', () => {
  const events = code(readFileSync('src/lib/events.ts', 'utf8'))
  for (const forbidden of ['answers', 'answer', 'email', 'resultPath', 'result_path', 'options']) {
    assert.ok(
      !new RegExp(`\\b${forbidden}\\b`).test(events),
      `events.ts mentions "${forbidden}"; that is content, not a count`,
    )
  }
  // A question NUMBER is as far as this goes: "they stopped at 7" is what
  // drop-off means and it describes nobody.
  assert.ok(events.includes('stoppedAt'))
})

test('the instrument and the consent screen are never split-tested', () => {
  // Testing a headline is marketing. Testing the wording of a consent screen
  // is an experiment on whether people notice what they are agreeing to.
  const src = readFileSync('src/lib/experiments.ts', 'utf8')
  const ids = Object.values(EXPERIMENTS).map((e) => e.id)
  for (const id of ids) {
    assert.ok(
      !/consent|privacy|question|option/i.test(id),
      `experiment "${id}" sounds like it varies the instrument or a notice`,
    )
  }
  assert.ok(src.includes('consent screen'), 'the rule must be written down')
})

test('the variant column is constrained, indexed, and grants nothing', () => {
  const sql = readFileSync('supabase/migrations/0003_quiz_variant.sql', 'utf8')
    .replace(/--.*$/gm, '')
  assert.ok(/check \(variant is null or variant in \('a', 'b'\)\)/i.test(sql))
  assert.ok(/create index if not exists/i.test(sql))
  assert.ok(!/create policy/i.test(sql), 'no new policy belongs here')
  assert.ok(!/\bgrant\b/i.test(sql), 'no new grant belongs here')
  for (const schema of ['public', 'staging']) {
    assert.ok(sql.includes(`'${schema}'`), `${schema} is missing`)
  }
})
