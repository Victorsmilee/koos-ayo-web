import { expect, test } from '@playwright/test'
import { NOINDEX_ROUTES, indexableRoutes } from '../src/lib/nav'

/**
 * Security, privacy boundary, header hardening, XSS escaping, and leak-guard
 * assertions executed against live browser responses.
 */

test('every response carries hardened security headers and omits X-Powered-By', async ({
  request,
}) => {
  for (const route of ['/', '/your-pattern', '/whatdoyouthink', '/privacy', '/about']) {
    const res = await request.get(route)
    expect(res.status()).toBe(200)
    const headers = res.headers()
    expect(headers['x-content-type-options']).toBe('nosniff')
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['x-frame-options']).toBe('SAMEORIGIN')
    expect(headers['x-powered-by']).toBeUndefined()
  }
})

test('noindex routes enforce X-Robots-Tag and public routes do not', async ({
  request,
}) => {
  for (const hidden of NOINDEX_ROUTES) {
    const res = await request.get(hidden)
    const tag = (res.headers()['x-robots-tag'] ?? '').toLowerCase()
    expect(tag, `${hidden} missing noindex X-Robots-Tag`).toContain('noindex')
    expect(tag, `${hidden} missing nofollow X-Robots-Tag`).toContain('nofollow')
  }

  for (const pub of indexableRoutes()) {
    const res = await request.get(pub)
    const tag = (res.headers()['x-robots-tag'] ?? '').toLowerCase()
    expect(tag, `${pub} unexpectedly sent noindex`).not.toContain('noindex')
  }
})

test('sensitive routes make zero third-party network requests and set no pre-consent cookies', async ({
  page,
  context,
}) => {
  for (const route of ['/whatdoyouthink', '/privacy', '/your-pattern']) {
    await context.clearCookies()
    const external: string[] = []
    const onRequest = (req: import('@playwright/test').Request) => {
      const host = new URL(req.url()).host
      if (host && !host.includes('127.0.0.1') && !host.includes('localhost')) {
        external.push(req.url())
      }
    }
    page.on('request', onRequest)
    await page.goto(route, { waitUntil: 'networkidle' })
    page.off('request', onRequest)

    expect(external, `${route} contacted a third-party host`).toEqual([])

    const cookies = await context.cookies()
    expect(
      cookies.filter((c) => c.name === 'koos_rid' || c.name === 'koos-quiz'),
      `${route} stored a response cookie before consent`,
    ).toEqual([])
  }
})

test('XSS payloads in URL query parameters never execute', async ({ page }) => {
  const probes = [
    '/?q=%3Cscript%3Ewindow.__xss%3D1%3C%2Fscript%3E&next=javascript:alert(1)',
    '/your-pattern?ref=%22%3E%3Cimg%20src%3Dx%20onerror%3Dwindow.__xss%3D1%3E',
    '/results?tab=%3Csvg%2Fonload%3Dwindow.__xss%3D1%3E',
    '/contact?from=%3Cscript%3Ewindow.__xss%3D1%3C%2Fscript%3E',
  ]

  for (const url of probes) {
    await page.goto(url)
    const triggered = await page.evaluate(
      () => Boolean((window as unknown as { __xss?: unknown }).__xss),
    )
    expect(triggered, `XSS payload executed on ${url}`).toBe(false)
  }
})

test('JSON-LD blocks escape closing script tags and HTML carries zero secrets', async ({
  request,
}) => {
  const secretMarkers = [
    'SUPABASE_SECRET_KEY',
    'sb_secret_',
    'BEGIN PRIVATE KEY',
    'service_role',
  ]

  for (const route of [...indexableRoutes(), '/privacy', '/whatdoyouthink']) {
    const res = await request.get(route)
    const html = await res.text()

    for (const marker of secretMarkers) {
      expect(html, `${route} leaked marker ${marker}`).not.toContain(marker)
    }

    const jsonLdMatches = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ]
    for (const match of jsonLdMatches) {
      expect(match[1]).not.toContain('</script')
      expect(() => JSON.parse(match[1])).not.toThrow()
    }
  }
})

test('every target=_blank link carries rel=noopener', async ({ page }) => {
  for (const route of [...indexableRoutes(), '/privacy', '/whatdoyouthink']) {
    await page.goto(route)
    const blankLinks = page.locator('a[target="_blank"]')
    const count = await blankLinks.count()
    for (let i = 0; i < count; i++) {
      const rel = (await blankLinks.nth(i).getAttribute('rel')) ?? ''
      expect(rel, `target=_blank link on ${route} missing noopener`).toMatch(
        /\bnoopener\b/i,
      )
    }
  }
})
