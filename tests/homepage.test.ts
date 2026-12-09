import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { PHOTOS } from '../src/lib/photos'
import { QUIZ_HREF } from '../src/lib/nav'

const home = readFileSync('src/app/page.tsx', 'utf8')
const code = home.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')

test('every photograph has alt text that describes it', () => {
  // The failure this prevents is silent. A photograph is swapped, the file
  // keeps its name, and the description now belongs to a picture that is no
  // longer there. Keeping both in one object is what makes that edit visible;
  // this only checks nobody shipped an empty one.
  for (const [id, photo] of Object.entries(PHOTOS)) {
    assert.ok(photo.alt.trim().length > 20, `${id}: alt text is too short to help`)
    assert.ok(photo.subject.trim().length > 0, `${id}: no subject for the placeholder`)
    assert.ok(
      !/^(image|photo|picture) of/i.test(photo.alt),
      `${id}: alt text should describe the scene, not announce that it is a photo`,
    )
  }
})

test('a photograph that has a file points inside public/photos', () => {
  // Placeholders have no src today. When a real file lands, the path is the
  // one thing that has to be right, because Next serves a 404 rather than
  // falling back to the placeholder.
  for (const [id, photo] of Object.entries(PHOTOS)) {
    const src = (photo as { src?: string }).src
    if (src === undefined) continue
    assert.ok(src.startsWith('/photos/'), `${id}: ${src} is not in public/photos`)
  }
})

test('the homepage links to the quiz through the one constant', () => {
  // Three buttons point at the quiz. A literal '/your-pattern' typed into one
  // of them is how a route rename leaves a dead button that still looks fine.
  assert.ok(code.includes('QUIZ_HREF'), 'the quiz link should come from lib/nav')
  assert.ok(
    !code.includes(`"${QUIZ_HREF}"`) && !code.includes(`'${QUIZ_HREF}'`),
    `the homepage hardcodes ${QUIZ_HREF}`,
  )
})

test('the question count is derived, not typed', () => {
  // The quiz is going from eight questions to twelve. Any number written into
  // the marketing copy becomes a lie on the day that lands, and nothing would
  // fail.
  assert.ok(code.includes('TOTAL_QUESTIONS'), 'the count should come from lib/quiz')
  assert.ok(
    !/\b(eight|twelve|\b8|12)\s+questions\b/i.test(code),
    'the homepage states a question count in words or digits',
  )
})

test('both hero variants exist and actually differ', () => {
  // A split test where both arms say the same thing costs the same traffic and
  // answers nothing.
  const block = code.slice(code.indexOf('const HERO'), code.indexOf('} as const'))
  const titles = [...block.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1])
  assert.equal(titles.length, 2, 'expected exactly two hero headlines')
  assert.notEqual(titles[0], titles[1], 'the two hero headlines are identical')
})

test('the homepage does not reach for the analytics library itself', () => {
  // lib/events.ts is the only file allowed to call it. See that file for why.
  assert.ok(!code.includes('@vercel/analytics'))
})
