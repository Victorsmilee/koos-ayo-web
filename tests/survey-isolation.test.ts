import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { NextRequest } from 'next/server'
import { middleware } from '../middleware'
import { analyticsAllowed } from '../src/lib/analytics-scope'
import { LOCALES } from '../src/lib/i18n'
import { EXPERIMENT_COOKIE } from '../src/lib/experiments'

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

const setsExperiment = (res: Response) =>
  (res.headers.get('set-cookie') ?? '').includes(`${EXPERIMENT_COOKIE}=`)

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

test('only a page being opened assigns the experiment; a background fetch never does', () => {
  // What a router prefetch looks like by the time middleware sees it: Next
  // strips its own prefetch headers first, so only the browser's remain.
  const prefetch = middleware(req('/en', { 'sec-fetch-dest': 'empty', 'sec-fetch-mode': 'cors' }))
  assert.ok(!setsExperiment(prefetch), 'a background fetch set koos-exp')
  const visit = middleware(req('/en', { 'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate' }))
  assert.ok(setsExperiment(visit), 'opening a page must still assign a variant (control)')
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
