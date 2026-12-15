import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

/**
 * The product is written KooS.
 *
 * Product Owner rule, 16 Nov 2026. Capital K, two lower-case o's, capital S.
 * This is a test rather than a note in the brand guide because a spelling rule
 * that lives only in prose drifts back within a month: one person writes KOOS
 * in a new component, nobody notices, and six months later the site spells its
 * own name two ways.
 *
 * The exceptions below are each deliberate, and each has a reason that is not
 * "we forgot".
 */

const WORDMARK = 'src/components/wordmark.tsx'

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? sources(join(dir, e.name))
      : /\.(ts|tsx)$/.test(e.name)
        ? [join(dir, e.name)]
        : [],
  )
}

test('the product is written KooS, never KOOS', () => {
  const offenders: string[] = []
  for (const file of sources('src')) {
    if (file === WORDMARK) continue
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        // KOOS-AYO is the wordmark: a lockup, not running copy. It keeps its
        // own letterforms wherever the brand is named formally.
        if (/KOOS(?!-AYO)/.test(line)) offenders.push(`${file}:${i + 1}`)
      })
  }
  assert.deepEqual(offenders, [], 'write KooS, not KOOS')
})

test('the logo keeps its own letterforms', () => {
  // The wordmark DRAWS the name, and the two overlapping O's of KOOS are the
  // whole idea of the mark. Respelling it there would delete the logo.
  const mark = readFileSync(WORDMARK, 'utf8')
  assert.ok(mark.includes('KOOS'), 'the wordmark must still draw KOOS')
  assert.ok(!mark.includes('KooS'), 'the drawn mark is not running copy')
})

test('the survey helper copy follows the rule, and the instrument did not move', () => {
  // The privacy box bullet is HELPER COPY, not the instrument. The backlog
  // records that classification, and the bullet was already rewritten once on
  // that basis when the results page was added. The instrument rule protects
  // questions, options and the thank-you text, and none of those contain the
  // product name at all.
  const src = readFileSync('src/lib/questions.ts', 'utf8')
  assert.ok(src.includes('KooS research team'), 'the helper copy was not updated')

  // What must NOT have moved. If any of these ever changes, comparison across
  // responses breaks and no spelling rule is worth that.
  assert.ok(src.includes("title: 'The AYO Relationship Study'"))
  assert.ok(src.includes("eyebrow: 'KOOS-AYO'"), 'the eyebrow is the wordmark')

  const guide = readFileSync('docs/brand/foundations/naming.md', 'utf8')
  assert.ok(
    guide.includes('KooS'),
    'the brand guide must carry the rule this test enforces',
  )
})

test('the quiz does not describe someone by how they argue', () => {
  // Brand guide, voice rule 2: describe behaviour and impact, never character.
  // "how you argue" labels the person rather than the moment, which is the
  // wrong footing for the first sentence someone reads.
  for (const file of sources('src/app/your-pattern')) {
    const text = readFileSync(file, 'utf8')
    assert.ok(!/how (you|they) argue/i.test(text), `"how you argue" in ${file}`)
  }
})

test('the sound is off until someone asks for it', () => {
  const src = readFileSync('src/components/quiet-sound.tsx', 'utf8')
  const code = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
  assert.ok(/useState\(false\)/.test(code), 'sound must default to off')
  // No autoplay, and nothing starts from an effect: browsers block audio
  // without a gesture, so an autoplaying version would fail silently on most
  // first loads and surprise everyone else.
  assert.ok(!/autoplay/i.test(code))
  assert.ok(!/useEffect\([^)]*start\(/.test(code), 'sound must not start on mount')
  // Generated in the browser. A hosted audio file would be the only
  // third-party connection on this page.
  assert.ok(!/\.(mp3|ogg|wav|m4a)\b/i.test(code), 'no audio file on this route')
  // Case-sensitive, and the tag must be followed by whitespace or a close.
  // A careless /<audio/i also matches `useRef<AudioContext>`, which is the
  // very API that makes the file unnecessary.
  assert.ok(!/<audio[\s/>]/.test(code), 'no <audio> element on this route')
})

/* ---------------------------- the design foundation ----------------------- */

test('Montserrat is the body font and Inter is kept for the mark alone', () => {
  // The wordmark is drawn as live <text> against Inter's metrics. Without it
  // the letters move, the geometry does not, and the word breaks; see
  // docs/brand/logo/font-dependency-test.png.
  const layout = readFileSync('src/app/layout.tsx', 'utf8')
  const css = readFileSync('src/app/globals.css', 'utf8')
  const mark = readFileSync('src/components/wordmark.tsx', 'utf8')

  assert.ok(layout.includes('Montserrat'), 'Montserrat is not loaded')
  assert.ok(layout.includes('Inter'), 'Inter must stay loaded for the wordmark')
  assert.ok(
    css.includes('--font-montserrat'),
    'body still asks for a different family',
  )
  assert.ok(
    mark.includes('--font-inter'),
    'the wordmark must name Inter itself, so a body font change cannot reach it',
  )
})

test('fonts are still self-hosted, so no request reaches Google', () => {
  const layout = readFileSync('src/app/layout.tsx', 'utf8')
  assert.ok(layout.includes("from 'next/font/google'"))
  assert.ok(!layout.includes('fonts.googleapis.com'))
  assert.ok(!layout.includes('fonts.gstatic.com'))
})

test('navigation is defined once, and the footer and header read it', () => {
  // /results existed, was linked from the footer, and was missing from every
  // written list of routes. One source stops that happening again.
  const header = readFileSync('src/components/site-header.tsx', 'utf8')
  const footer = readFileSync('src/components/site-footer.tsx', 'utf8')
  for (const src of [header, footer]) {
    assert.ok(src.includes("from '@/lib/nav'"), 'nav must come from lib/nav')
  }
  const nav = readFileSync('src/lib/nav.ts', 'utf8')
  for (const href of ['/how-it-works', '/your-pattern', '/about', '/research']) {
    assert.ok(nav.includes(href), `${href} missing from the nav source`)
  }
})

test('the mobile menu is a real dialog, not a div with a z-index', () => {
  // The browser then traps focus, closes on Escape, and makes the page behind
  // it inert. Those are the three things a hand-rolled menu gets wrong.
  const header = readFileSync('src/components/site-header.tsx', 'utf8')
  const code = header.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1')
  assert.ok(code.includes('<dialog'), 'the mobile menu must be a dialog element')
  assert.ok(code.includes('showModal()'), 'open it modally or focus is not trapped')
  assert.ok(/aria-expanded/.test(code), 'the toggle must report its state')
})

test('every photograph goes through Figure, which cannot be used without alt', () => {
  const figure = readFileSync('src/components/ui/figure.tsx', 'utf8')
  // Required in the type, not optional with a default.
  assert.ok(/\n  alt: string\n/.test(figure), 'alt must be required')
  assert.ok(figure.includes('sizes'), 'a phone must not be served a desktop file')
  assert.ok(figure.includes('aspectRatio'), 'the box must exist before the bytes')
  assert.ok(figure.includes("loading={priority ? undefined : 'lazy'}"))
})

test('the brand guide records both rule reversals', () => {
  // A rule that changes without the guide changing is a rule the next person
  // will apply from memory.
  const type = readFileSync('docs/brand/foundations/typography.md', 'utf8')
  const usage = readFileSync('docs/brand/foundations/usage.md', 'utf8')
  assert.ok(type.includes('Montserrat'), 'typography guide still says Inter only')
  assert.ok(
    type.includes('font-dependency-test.png'),
    'the guide must say why Inter stays',
  )
  assert.ok(usage.includes('9 Dec 2026'), 'the imagery reversal is undated')
  assert.ok(
    /nothing on the survey or quiz routes/i.test(usage),
    'photography must still be kept off the question screens',
  )
})

test('the six product terms are written exactly, in every language', () => {
  /*
   * A hard rule in CLAUDE.md, and one a translation can break without anyone
   * noticing: the names stay in English in all six locale bundles, so a
   * translator lower-casing "Before You Send" to make it read like a sentence
   * is the likely failure, not a typo in English copy. Currently 165
   * occurrences across src, every one exact.
   *
   * Only space-separated matches count. A kebab-case route id or a
   * SCREAMING_CASE prompt heading is not running copy, and "before you send
   * them" is ordinary English rather than the feature, so an object pronoun
   * straight after the phrase is skipped.
   */
  const TERMS = [
    'Reaction Interrupt',
    'Before You Send',
    'Challenge Me',
    'Two Truths',
    'Outcome Feedback',
    'Relationship Playbook',
  ] as const

  const offenders: string[] = []
  for (const file of sources('src')) {
    readFileSync(file, 'utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const term of TERMS) {
          const re = new RegExp(term.replace(/ /g, '\\s'), 'gi')
          for (const m of line.matchAll(re)) {
            if (m[0] === term) continue
            if (m[0] === m[0].toUpperCase()) continue
            const after = line.slice(m.index + m[0].length)
            if (/^\s+(it|them|that|this|anything|something)\b/i.test(after)) continue
            offenders.push(`${file}:${i + 1} wrote "${m[0]}", not "${term}"`)
          }
        }
      })
  }
  assert.deepEqual(offenders, [], 'use the product terms exactly as written')
})
