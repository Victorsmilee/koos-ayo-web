import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

/**
 * The outlined logo files must carry the same geometry as the component.
 *
 * `src/components/wordmark.tsx` draws the mark with live <text>, pinned to
 * Inter. `docs/brand/logo/*.outlined.svg` draw the same mark with the letters
 * converted to paths, for anywhere Inter is not installed: a print shop, a
 * partner's deck, a PDF.
 *
 * They are two copies of one drawing, and copies drift. These did. The wordmark
 * was tightened twice, on 9 and 10 Dec 2026, and both times the outlined files
 * were left on the old coordinates, so the brand folder quietly held a logo the
 * site had stopped using. Nothing failed, because nothing was looking.
 *
 * This looks. It compares the numbers that define the mark rather than the
 * whole file, because the letterforms legitimately differ: one is text, the
 * other is paths.
 */
const component = readFileSync('src/components/wordmark.tsx', 'utf8')
const short = readFileSync('docs/brand/logo/06-wordmark-koos-short.outlined.svg', 'utf8')
const full = readFileSync('docs/brand/logo/07-wordmark-koos-ayo-joy.outlined.svg', 'utf8')

/** Every `cx="..." cy="..." r="..."` triple, in document order. */
function circles(src: string): string[] {
  return [...src.matchAll(/cx="([\d.]+)"\s+cy="([\d.]+)"\s+r="([\d.]+)"/g)].map(
    (m) => `${m[1]},${m[2]},${m[3]}`,
  )
}

/** Every `d="M..."` ray path, in document order. */
function rays(src: string): string[] {
  return [...src.matchAll(/d="(M[\d.]+ [\d.]+L[\d.]+ [\d.]+)"/g)].map((m) => m[1])
}

test('the outlined wordmarks carry the component viewBox', () => {
  const vbs = [...component.matchAll(/'0 0 (\d+) 64'/g)].map((m) => m[1])
  assert.equal(vbs.length, 2, 'expected the short and full viewBox in the component')
  const [fullVb, shortVb] = vbs // short ? full-short : full-long, in that order
  assert.ok(
    short.includes(`viewBox="0 0 ${fullVb} 64"`),
    `06 outlined is not on viewBox ${fullVb}`,
  )
  assert.ok(
    full.includes(`viewBox="0 0 ${shortVb} 64"`),
    `07 outlined is not on viewBox ${shortVb}`,
  )
})

test('the outlined wordmarks carry the component circle geometry', () => {
  const want = circles(component)
  assert.ok(want.length >= 4, 'found no circles in the component; the guard is not reading it')
  // The short file holds the KOOS circles: the lens clip and the two rings.
  for (const c of circles(short)) {
    assert.ok(want.includes(c), `06 outlined has a circle at ${c} that the component does not`)
  }
  // The full file holds those plus the AYO O.
  assert.deepEqual(
    circles(full),
    want,
    'the outlined wordmark and the component disagree on circle geometry',
  )
})

test('the outlined wordmark carries the component joy rays', () => {
  const want = rays(component)
  assert.equal(want.length, 6, 'expected six joy rays in the component')
  assert.deepEqual(rays(full), want, 'the joy rays have drifted from the component')
})

/* -------------------------------------------------------------------------
 * The turning halo, 11 Dec 2026.
 *
 * The rays rotate; their coordinates must not. Everything above compares the
 * component against the static outlined asset, and a transform written into
 * the path data rather than the stylesheet would break that silently.
 * ---------------------------------------------------------------------- */

test('the halo turns, and turns about the centre of the AYO O', () => {
  const css = readFileSync('src/app/globals.css', 'utf8')
  assert.match(css, /@keyframes koos-halo-turn/)
  assert.match(css, /\.koos-halo\s*\{[^}]*animation:\s*koos-halo-turn/)
  // fill-box would spin the rays around their own bounding box, which is not
  // the centre of the O, and the halo would wobble off axis.
  assert.match(css, /\.koos-halo\s*\{[^}]*transform-box:\s*view-box/)
  assert.match(css, /transform-origin:\s*227\.6px\s+31\.8px/)
})

test('an endless animation is stopped under reduced motion, not sped up', () => {
  const css = readFileSync('src/app/globals.css', 'utf8')
  const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'))
  assert.match(
    reduced,
    /\.koos-halo\s*\{[^}]*animation:\s*none\s*!important/,
    'the blanket 0.01ms rule makes an infinite animation flicker, not stop',
  )
})

test('the halo is a class on the ray group, never baked into the geometry', () => {
  const svg = readFileSync('src/components/wordmark.tsx', 'utf8')
  assert.match(svg, /className="koos-halo"/)
  // The rays must not be hidden by a viewport breakpoint. They were, with
  // `hidden sm:inline`, so every phone rendered the wordmark without its joy
  // while desktop kept it. The brand rule drops the rays below a RENDERED
  // width of 120px, which a viewport width does not measure: the header mark
  // is 124px wide at 390px and at 1440px alike.
  assert.ok(
    !/koos-halo[^"]*\b(hidden|sm:|md:|lg:)/.test(svg),
    'the rays are the same at every viewport; size the mark with `width`',
  )
  // No transform attribute anywhere in the mark: the outlined asset and the
  // component have to stay comparable coordinate for coordinate.
  assert.ok(
    !/\stransform=/.test(svg),
    'rotate in CSS, not with an SVG transform attribute',
  )
})

/**
 * The app icon is the two connected O's, and it is the same mark in both
 * repositories.
 *
 * It had drifted twice over. The icon masked a vertical slot out of the
 * middle of the two circles, which erased the overlap, and the overlap is the
 * whole idea of the mark: koos, together, and the lens is the space they
 * share. And the copy in `koos-ayo` had become teal (#2f6f6b) while this one
 * stayed purple, so the two halves of one product showed two different
 * favicons.
 */
test('the icon shows the overlap, in the accent, not a slot cut out of it', () => {
  const icon = readFileSync('src/app/icon.svg', 'utf8')

  // The lens is drawn, and nothing is masked away.
  assert.match(icon, /clipPath/, 'the shared lens is gone from the icon')
  assert.ok(
    !/<mask\b/.test(icon),
    'the icon masks its middle again, which erases the overlap it exists to show',
  )

  // Accent purple, and the rose lens, matching the wordmark.
  assert.match(icon, /#6b4ea8/, 'the icon rings are not the light accent')
  assert.match(icon, /#b49be4/, 'the icon rings have no dark-mode accent')
  assert.match(icon, /#a05468/, 'the lens is not the light rose')
  assert.ok(!/#2f6f6b|#5fa8a2/i.test(icon), 'the icon has drifted back to teal')
})

test('the icon carries the wordmark geometry, not an approximation', () => {
  /*
   * wordmark.tsx draws r=14.8 with centres 20 apart and a 5.2 stroke. The
   * icon is that shape scaled to a 64 box, so the logo and the icon cannot
   * come apart. Ratios, because the scale differs.
   */
  const mark = readFileSync('src/components/wordmark.tsx', 'utf8')
  assert.match(mark, /r="14\.8"/, 'the wordmark radius moved; rescale the icon')

  const icon = readFileSync('src/app/icon.svg', 'utf8')
  const circles = [...icon.matchAll(/<circle cx="([\d.]+)" cy="[\d.]+" r="([\d.]+)"/g)]
  assert.ok(circles.length >= 3, 'the icon no longer draws a lens and two rings')
  const r = Number(circles[0]![2])
  const xs = circles.map((c) => Number(c[1]!))
  const gap = Math.max(...xs) - Math.min(...xs)
  const stroke = Number(icon.match(/stroke-width="([\d.]+)"/)![1]!)

  assert.ok(
    Math.abs(gap / r - 20 / 14.8) < 0.02,
    `rings sit ${(gap / r).toFixed(3)} radii apart, the wordmark uses ${(20 / 14.8).toFixed(3)}`,
  )
  assert.ok(
    Math.abs(stroke / r - 5.2 / 14.8) < 0.02,
    `stroke is ${(stroke / r).toFixed(3)} of the radius, the wordmark uses ${(5.2 / 14.8).toFixed(3)}`,
  )
})
