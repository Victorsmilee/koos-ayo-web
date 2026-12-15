import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

/**
 * Two layout rules that a screenshot shows and a type check never will.
 *
 * Both were real defects found by rendering the pages at 390px and 1366px on
 * 15 Dec 2026, not by reading the files:
 *
 *   1. A native <select> draws its arrow inside its own content box. With
 *      symmetric padding the longest option label runs under the arrow: on the
 *      safety page at 390px, "International directory (Find A Helpline)" read
 *      as "International directory (Find A Helpli". Every select therefore
 *      turns the native arrow off and reserves a lane for ours.
 *   2. The quick safety check put its question and its two answers in one
 *      `justify-between` row with `shrink-0` buttons. Inside the 576px result
 *      column that squeezed the question into a seven-line ribbon with a dead
 *      block of whitespace beside it. The question now sits above its answers.
 */

const SRC = join(process.cwd(), 'src')

function tsxFiles(dir: string): string[] {
  const out: string[] = []
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry)
    if (statSync(path).isDirectory()) out.push(...tsxFiles(path))
    else if (entry.endsWith('.tsx')) out.push(path)
  }
  return out
}

/**
 * The className of the first element opened at `from`.
 *
 * Not a tag slice: `onChange={(e) => ...}` puts a `>` inside the tag, so
 * reading up to the first `>` stops before the className and the check silently
 * passes. Ask for the attribute itself.
 */
function classNameAfter(source: string, from: number): string {
  // `className="..."` and `className={['...', ...].join(' ')}` both count:
  // take the first quoted run after the attribute name.
  const match = /className=\{?\[?\s*(?:"([^"]*)"|'([^']*)')/.exec(
    source.slice(from),
  )
  return match ? (match[1] ?? match[2] ?? '') : ''
}

test('every select reserves a lane for its own chevron', () => {
  const offenders: string[] = []
  for (const file of tsxFiles(SRC)) {
    const source = readFileSync(file, 'utf8')
    // `<select` followed by whitespace: a prose `<select>` in a comment is
    // not an element and has no className of its own to find.
    const opens = /<select\s/g
    let open: RegExpExecArray | null
    while ((open = opens.exec(source)) !== null) {
      const classes = classNameAfter(source, open.index)
      // A transparent select laid over a drawn control (the language
      // switcher's pattern in apps/app) has no arrow to collide with.
      if (classes.includes('opacity-0')) continue
      if (!classes.includes('appearance-none') || !classes.includes('pr-10')) {
        offenders.push(file.replace(process.cwd() + '/', ''))
      }
    }
  }
  assert.deepEqual(
    offenders,
    [],
    `these selects let an option label run under the native arrow: ${offenders.join(', ')}`,
  )
})

const PANEL = readFileSync(
  join(SRC, 'components/quiz-safety-panel.tsx'),
  'utf8',
)

test('the quick safety check question sits above its answers', () => {
  const heading = PANEL.indexOf('id="safety-check-heading"')
  assert.ok(heading > 0, 'the quick safety check heading is gone')

  // The row that held the question and the buttons side by side.
  assert.ok(
    !PANEL.includes('sm:items-center sm:justify-between'),
    'the question is back in a justify-between row with its answers',
  )

  const after = PANEL.slice(heading)
  const answers = after.split('aria-pressed').slice(1)
  assert.equal(answers.length, 2, 'both safety answers must follow the question')
  for (const answer of answers) {
    const classes = classNameAfter(answer, 0)
    assert.ok(
      classes.includes('w-full') && classes.includes('sm:w-auto'),
      'a safety answer must fill the width on a phone and shrink from sm up',
    )
  }
})
