import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { LOCALES } from '../src/lib/i18n'
import { getQuizDictionary } from '../src/lib/locales/quiz'

const CLIENT = readFileSync(
  join(process.cwd(), 'src/app/your-pattern/quiz-client.tsx'),
  'utf8',
)

/**
 * The result screen is read through two lenses: "what you do" and "what to do
 * about it". The second one carries the recommendation and the account
 * handoff, so the rules below are not cosmetic - each of them is the thing
 * that stops a tabbed result stranding the reader on the first pane.
 */

test('the result screen offers both lenses', () => {
  assert.match(CLIENT, /id="result-pane-pattern"/)
  assert.match(CLIENT, /id="result-pane-helps"/)
  assert.match(CLIENT, /role="tablist"/)
})

test('safety resources are never behind a tab', () => {
  const safety = CLIENT.indexOf('<QuizSafetyPanel')
  const tablist = CLIENT.indexOf('role="tablist"')
  const firstPane = CLIENT.indexOf('id="result-pane-pattern"')
  assert.ok(safety > 0, 'the safety panel is gone')
  assert.ok(
    safety < tablist && safety < firstPane,
    'the safety panel must render above the tabs, outside both panes',
  )
  // Exactly one: a second copy inside a pane would be hidden half the time.
  assert.equal(CLIENT.split('<QuizSafetyPanel').length - 1, 1)
})

test('safety-first mode drops the tabs rather than hiding half the page', () => {
  assert.match(CLIENT, /const tabbed = safetyTier !== 'safety_first'/)
  assert.match(CLIENT, /hidden=\{tabbed && resultTab !== 'pattern'\}/)
  assert.match(CLIENT, /hidden=\{tabbed && resultTab !== 'helps'\}/)
})

test('the first pane hands over instead of dead-ending', () => {
  const handover = CLIENT.indexOf('resultHandoverCta')
  const paneTwo = CLIENT.indexOf('id="result-pane-helps"')
  assert.ok(handover > 0, 'no handover out of the first pane')
  assert.ok(
    handover < paneTwo,
    'the handover belongs at the end of the first pane, not in the second',
  )
  // Both routes into the second lens clear the unread dot.
  assert.equal(CLIENT.split('onClick={showHelps}').length - 1, 2)
  assert.match(CLIENT, /setHelpsSeen\(true\)/)
})

test('the account handoff sits in the second pane, after the recommendation', () => {
  const paneTwo = CLIENT.indexOf('id="result-pane-helps"')
  const handoff = CLIENT.indexOf('6. Optional, dismissible account handoff')
  assert.ok(
    paneTwo > 0 && handoff > paneTwo,
    'nobody should be asked to make an account before seeing what it gives them',
  )
})

test('the unread dot is decoration, not the only carrier of state', () => {
  // A dot alone conveys state by colour and shape, which a screen reader
  // cannot relay. aria-selected on the tab is what actually carries it.
  assert.match(CLIENT, /aria-hidden="true"\s*\n\s*className="ml-1\.5/)
  assert.match(CLIENT, /aria-selected=\{resultTab === 'helps'\}/)
})

test('every locale names both lenses', () => {
  for (const locale of LOCALES) {
    const d = getQuizDictionary(locale)
    for (const key of [
      'resultLensLabel',
      'resultTabPattern',
      'resultTabHelps',
      'resultHandoverCta',
    ] as const) {
      assert.ok(
        typeof d.ui[key] === 'string' && d.ui[key].trim().length > 0,
        `${locale} is missing ui.${key}`,
      )
    }
  }
})

test('the tab control is outlined as a control, not as a hairline', () => {
  // globals.css: control-line must clear 3:1 for WCAG 1.4.11 and must not be
  // merged with the decorative `line`. The segmented control is a control.
  const tablist = CLIENT.slice(CLIENT.indexOf('role="tablist"') - 400)
  assert.match(tablist.slice(0, 600), /border-control-line/)
})

test('tab targets stay at 52px', () => {
  const tabs = CLIENT.match(/min-h-\[(\d+)px\]/g) ?? []
  assert.ok(tabs.length > 0)
  for (const t of tabs) {
    const px = Number(t.match(/\d+/)![0])
    assert.ok(px >= 40, `${t} is below the smallest allowed target`)
  }
  assert.ok(
    CLIENT.includes('min-h-[52px] rounded-koos text-sm font-bold'),
    'the lens tabs must be 52px',
  )
})
