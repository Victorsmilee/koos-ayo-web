import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { LOCALES } from '../src/lib/i18n'
import { getHomeDictionary } from '../src/lib/locales/home'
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

test('no page promises a number of questions', () => {
  /*
   * Product Owner decision, 10 Dec 2026: the copy states no count at all.
   *
   * It used to say "eight questions", and for a while that was true of
   * everybody. It stopped being true the day the solo path was added, because
   * someone who answers "Single at the moment" is asked eight questions and
   * someone dating is asked twelve. A single number cannot describe a quiz
   * that branches, and the number was the one promise on the page that a
   * visitor could catch us breaking within ninety seconds.
   *
   * Time replaces it. "About two minutes" is true on both paths and is what
   * someone actually wants to know before they start.
   *
   * The progress indicator inside the quiz is exempt and stays: "3 of 8" is
   * counted from the path the visitor is actually on, so it cannot be wrong.
   */
  const strip = (src: string) =>
    src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
  const pages = [
    'src/app/page.tsx',
    'src/app/your-pattern/page.tsx',
    'src/app/your-pattern/quiz-client.tsx',
    'src/app/privacy/page.tsx',
    'src/lib/schema.ts',
  ]
  /*
   * "one" is left out on purpose. The privacy notice says "One question asks
   * how important faith or religion is", which is the research survey
   * describing itself and is not a claim about the quiz's length. A count of
   * one was never the promise this guard exists to catch.
   */
  const spelled =
    /\b(two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d+)[-\s]questions?\b/i
  for (const file of pages) {
    const body = strip(readFileSync(file, 'utf8'))
    assert.ok(!spelled.test(body), `${file} states a question count in words or digits`)
    assert.ok(
      !/TOTAL_QUESTIONS/.test(body),
      `${file} interpolates TOTAL_QUESTIONS; the count is no longer stated in copy`,
    )
  }
})

test('both hero variants exist and actually differ', () => {
  // A split test where both arms say the same thing costs the same traffic and
  // answers nothing.
  const block = code.slice(code.indexOf('const HERO'), code.indexOf('} as const'))
  const titles = [...block.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1])
  assert.equal(titles.length, 2, 'expected exactly two hero headlines')
  assert.notEqual(titles[0], titles[1], 'the two hero headlines are identical')
})

test('the hero prints one block of lead copy, not a lead plus a loose line', () => {
  /*
   * Product Owner decision, 15 Dec 2026: the standalone partner line is gone.
   *
   * The hero used to print `heroLead` and then a second paragraph,
   * `heroSubline`, which said "Your partner does not need to join." on its
   * own. With the English split-test leads it read the sentence twice in a
   * row, and even once that was fixed it left the page leading on what the
   * product does NOT require rather than on what it does. The reassurance now
   * sits at the end of the lead, said once.
   *
   * This fails if either half comes back: the paragraph in the page, or the
   * key in any of the six dictionaries.
   */
  const prose = code.slice(code.indexOf('<Prose>'), code.indexOf('</Prose>'))
  const paragraphs = [...prose.matchAll(/<p\s/g)].length
  assert.equal(paragraphs, 1, `the hero renders ${paragraphs} paragraphs, expected 1`)
  assert.ok(!code.includes('heroSubline'), 'the hero still renders a standalone subline')

  for (const loc of LOCALES) {
    const home = getHomeDictionary(loc) as unknown as Record<string, unknown>
    assert.ok(!('heroSubline' in home), `${loc}: heroSubline is still in the dictionary`)
  }
})

test('the English hero headline in the page matches the one in the dictionary', () => {
  // English reads `HERO` in this file and the other five read `heroTitleA`,
  // because only English is in the split test. Two copies of one sentence
  // drift: edit the const alone and English silently reads a different
  // headline from every other language, which no test would otherwise notice.
  const block = code.slice(code.indexOf('const HERO'), code.indexOf('} as const'))
  const a = /a:\s*\{\s*title:\s*'([^']+)'/.exec(block)
  assert.ok(a, 'could not find the variant a headline')
  assert.equal(a[1], getHomeDictionary('en').heroTitleA)
})

test('the homepage does not reach for the analytics library itself', () => {
  // lib/events.ts is the only file allowed to call it. See that file for why.
  assert.ok(!code.includes('@vercel/analytics'))
})
