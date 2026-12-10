import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'

/**
 * The function region is a published claim, so it belongs in git.
 *
 * Four pages tell a respondent, in the privacy notice and twice more, that the
 * code handling their answers runs in Frankfurt. Until now the only thing
 * making that true was a dropdown in the Vercel dashboard. Nothing in the
 * repository recorded it, nothing failed if it changed, and the claim is the
 * sort a regulator reads against `docs/gdpr/ropa.md` section 7 in the private
 * repository, which says the same.
 *
 * `vercel.json` now pins it, and these tests tie the two together: change the
 * region and the copy becomes a lie, so the build goes red rather than the
 * notice going quietly wrong.
 *
 * Verified against the Vercel documentation for the current platform
 * (vercel.com/docs/functions/configuring-functions/region, last updated
 * 11 Aug 2026): the property is `regions`, an array of region ids, `fra1` is
 * Frankfurt, Germany (eu-central-1), and the Hobby plan allows a single
 * region. Asking for more regions than the plan allows fails the deployment
 * before the build step, which is why the length is asserted and not just the
 * contents.
 *
 * The region binds at DEPLOY time. A change here does nothing until the next
 * deployment, so a passing suite means the repository is right, not that
 * production has caught up.
 */

const config = JSON.parse(readFileSync('vercel.json', 'utf8'))

// The city each region id actually is, so the copy below can be checked
// against the pin rather than against someone's memory. Only the EU regions
// are listed: anything else is a finding on its own.
const CITY_OF: Record<string, string> = {
  fra1: 'Frankfurt',
  arn1: 'Stockholm',
  dub1: 'Dublin',
  cdg1: 'Paris',
  lhr1: 'London',
}

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? sources(join(dir, e.name))
      : /\.(ts|tsx)$/.test(e.name)
        ? [join(dir, e.name)]
        : [],
  )
}

test('vercel.json pins exactly one function region', () => {
  assert.ok(Array.isArray(config.regions), 'regions must be an array')
  assert.equal(
    config.regions.length,
    1,
    'Hobby allows a single region, and more than one fails the deployment before the build',
  )
})

test('the pinned region is fra1, Frankfurt, which the privacy notice relies on', () => {
  assert.equal(config.regions[0], 'fra1')
  assert.equal(CITY_OF[config.regions[0]], 'Frankfurt')
})

test('the pinned region is in the EU, which is what the notice actually promises', () => {
  assert.ok(
    Object.hasOwn(CITY_OF, config.regions[0]),
    `${config.regions[0]} is not a region this repository knows to be in the EU. ` +
      'The privacy notice and ropa.md section 7 both tell respondents the code ' +
      'handling their answers runs in the EU. Moving outside it is a change of ' +
      'processing location, not a configuration tweak.',
  )
})

test('every page naming a city names the city the region is pinned to', () => {
  const expected = CITY_OF[config.regions[0]]
  const claiming: string[] = []

  for (const file of sources('src')) {
    const text = readFileSync(file, 'utf8')
    for (const [id, city] of Object.entries(CITY_OF)) {
      if (!text.includes(city)) continue
      claiming.push(file)
      assert.equal(
        city,
        expected,
        `${file} tells the reader the site runs in ${city}, but vercel.json ` +
          `pins ${config.regions[0]} (${expected}). Either move the pin or ` +
          `change the copy; ${id} and the notice must agree.`,
      )
    }
  }

  // The claim exists in four places and is the reason this file exists. If it
  // ever drops to zero the pin is no longer load-bearing and this suite is
  // guarding nothing, which is worth knowing.
  assert.ok(
    claiming.length >= 4,
    `expected the city to be claimed in at least four files, found ${claiming.length}: ` +
      claiming.join(', '),
  )
})

test('the schema served to search engines carries the same claim as the pages', () => {
  const schema = readFileSync('src/lib/schema.ts', 'utf8')
  assert.match(schema, new RegExp(CITY_OF[config.regions[0]]))
  assert.match(schema, /European Union/)
})

test('vercel.json declares its schema, so an unknown key is caught in the editor', () => {
  assert.equal(config.$schema, 'https://openapi.vercel.sh/vercel.json')
})
