import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { NextRequest } from 'next/server'
import { middleware } from '../middleware'
import { analyticsAllowed } from '../src/lib/analytics-scope'
import { LOCALES } from '../src/lib/i18n'
import { RETIRED_EXPERIMENT_COOKIE } from '../src/lib/experiments'

/**
 * The survey carries no analytics and no experiment cookie, at ANY URL.
 * EXECUTED against the real middleware, 23 Dec 2026.
 *
 * The earlier guards read the source for the string 'whatdoyouthink' and
 * passed while /en/whatdoyouthink served the instrument with the Vercel
 * Insights script and set koos-exp, which the audit reproduced in production.
 */

const req = (path: string, headers: Record<string, string> = {}) =>
  new NextRequest(`https://koos-ayo.com${path}`, { headers })

// Setting the retired split-test cookie to a VALUE is what must never come
// back. Expiring it (empty value, Max-Age=0) is the opposite, and is wanted.
const setsExperiment = (res: Response) =>
  new RegExp(`${RETIRED_EXPERIMENT_COOKIE}=[^;\\s]`).test(res.headers.get('set-cookie') ?? '')

test('every locale-prefixed survey URL 308s to the bare survey and sets nothing', () => {
  for (const locale of LOCALES) {
    for (const suffix of ['', '/', '?ref=x']) {
      const res = middleware(req(`/${locale}/whatdoyouthink${suffix}`))
      assert.equal(res.status, 308, `/${locale}/whatdoyouthink${suffix}`)
      const to = new URL(res.headers.get('location') ?? '')
      // Next keeps a trailing slash on the clone and normalises it itself.
      assert.equal(to.pathname.replace(/\/$/, ''), '/whatdoyouthink')
      if (suffix === '?ref=x') assert.equal(to.search, '?ref=x')
      assert.ok(!setsExperiment(res), `cookie on /${locale}/whatdoyouthink`)
    }
  }
})

test('no request ever stores an experiment on the device, 24 Dec 2026', () => {
  // Product Owner decision: the split test runs without a cookie. A page
  // being opened, a background fetch and an unprefixed redirect all set none.
  for (const [path, headers] of [
    ['/en', { 'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate' }],
    ['/en', { 'sec-fetch-dest': 'empty', 'sec-fetch-mode': 'cors' }],
    ['/', {}],
    ['/your-pattern?v=b', {}],
  ] as const) {
    const res = middleware(req(path, headers))
    assert.ok(!setsExperiment(res), `${path} set ${RETIRED_EXPERIMENT_COOKIE}`)
  }
})

test('a browser still holding the retired cookie has it expired, as the notice promises', () => {
  for (const path of ['/en', '/']) {
    const res = middleware(req(path, { cookie: `${RETIRED_EXPERIMENT_COOKIE}=hero-headline:b` }))
    const header = res.headers.get('set-cookie') ?? ''
    assert.match(header, new RegExp(`${RETIRED_EXPERIMENT_COOKIE}=;`), `${path} did not clear it`)
    assert.match(header, /Max-Age=0/i, `${path} did not expire it`)
  }
  // And a visitor without it gets no Set-Cookie for it at all.
  assert.ok(!(middleware(req('/en')).headers.get('set-cookie') ?? '').includes(RETIRED_EXPERIMENT_COOKIE))
})

test('the prefetch check does not rely on headers Next.js removes before middleware', () => {
  const src = readFileSync('middleware.ts', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  for (const stripped of ['next-router-prefetch', "'rsc'", '_rsc']) {
    assert.ok(!src.includes(stripped), `${stripped} never reaches middleware`)
  }
})

test('analytics is refused on the survey under every prefix, allowed elsewhere', () => {
  assert.equal(analyticsAllowed('/whatdoyouthink'), false)
  for (const locale of LOCALES) {
    assert.equal(analyticsAllowed(`/${locale}/whatdoyouthink`), false, locale)
    assert.equal(analyticsAllowed(`/${locale}/whatdoyouthink/`), false, locale)
    assert.equal(analyticsAllowed(`/${locale}/pricing`), true, locale)
  }
  assert.equal(analyticsAllowed('/en'), true)
})

test('the analytics component asks the locale-aware check, not a raw prefix', () => {
  const src = readFileSync('src/components/analytics.tsx', 'utf8')
  assert.match(src, /analyticsAllowed\(usePathname\(\)\)/)
  assert.doesNotMatch(src, /pathname\?\.startsWith\(/, 'the raw startsWith check is what let /en/whatdoyouthink through')
})
