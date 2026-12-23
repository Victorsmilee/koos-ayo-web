import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

/**
 * Every localStorage call in the theme toggle sits inside a try block.
 * Storage throws in private browsing and sandboxed frames; the unguarded read
 * on mount threw there (23 Dec 2026 audit).
 */
test('the theme toggle never touches storage outside a try block', () => {
  const src = readFileSync('src/components/theme-toggle.tsx', 'utf8')
  const lines = src.split('\n')
  let depth = 0
  lines.forEach((line, i) => {
    if (/\btry\s*\{/.test(line)) depth += 1
    if (/localStorage\./.test(line) && !line.trim().startsWith('//')) {
      assert.ok(depth > 0, `line ${i + 1} reads storage unguarded: ${line.trim()}`)
    }
    if (/\}\s*catch\b/.test(line)) depth -= 1
  })
})
