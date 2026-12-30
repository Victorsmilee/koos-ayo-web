import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

/**
 * An event nobody raises reads as if something were being measured. Two did,
 * and the privacy notice described one of them (30 Dec 2026).
 */
function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sources(join(dir, e.name)) : /\.tsx?$/.test(e.name) ? [join(dir, e.name)] : [],
  )
}

test('every declared event is raised somewhere, and never by the survey', () => {
  const events = readFileSync('src/lib/events.ts', 'utf8')
  const names = [...events.matchAll(/export function (\w+)\(/g)].map((m) => m[1]!)
  assert.ok(names.length > 5)
  const files = sources('src').filter((f) => !f.endsWith(join('lib', 'events.ts')))
  const code = files.map((f) => readFileSync(f, 'utf8')).join('\n')
  for (const name of names) assert.match(code, new RegExp(`\\b${name}\\(`), `${name} is never raised`)
  for (const f of files.filter((f) => f.includes('whatdoyouthink'))) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /lib\/events/, f)
  }
})
