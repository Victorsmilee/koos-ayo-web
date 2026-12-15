import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { LOCALES } from '../src/lib/i18n'
import { getUiDictionary } from '../src/lib/locales/ui'
import { homePageSchema } from '../src/lib/schema'
import {
  FOOTER_NAV,
  NOINDEX_ROUTES,
  PRIMARY_NAV,
  indexableRoutes,
  live,
} from '../src/lib/nav'

function pages(dir = 'src/app', prefix = ''): { route: string; file: string }[] {
  const out: { route: string; file: string }[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    // Route groups and private folders are not routes.
    if (entry.name.startsWith('_') || entry.name.startsWith('(')) continue
    const file = join(dir, entry.name, 'page.tsx')
    if (existsSync(file)) out.push({ route: `${prefix}/${entry.name}`, file })
    out.push(...pages(join(dir, entry.name), `${prefix}/${entry.name}`))
  }
  if (prefix === '' && existsSync('src/app/page.tsx')) {
    out.unshift({ route: '/', file: 'src/app/page.tsx' })
  }
  return out
}

const all = pages()
const sendsNoindex = (file: string) =>
  /robots:\s*\{[^}]*index:\s*false/.test(readFileSync(file, 'utf8'))

test('every page that sends noindex is on the noindex list', () => {
  // The failure this catches: a page is marked noindex in its own metadata,
  // nobody updates lib/nav.ts, and the sitemap goes on advertising it. A
  // crawler reports that as an error against the whole site.
  for (const { route, file } of all) {
    if (!sendsNoindex(file)) continue
    assert.ok(
      NOINDEX_ROUTES.includes(route),
      `${route} sends noindex but is not in NOINDEX_ROUTES`,
    )
  }
})

test('nothing on the noindex list quietly became indexable', () => {
  // The opposite mistake. The directive is removed from a page, the route
  // stays on the list, and the page is kept out of the sitemap for months
  // with nobody noticing it is missing.
  for (const route of NOINDEX_ROUTES) {
    const page = all.find((p) => p.route === route)
    assert.ok(page, `${route} is on the noindex list but has no page`)
    assert.ok(
      sendsNoindex(page.file),
      `${route} is on the noindex list but no longer sends noindex`,
    )
  }
})

test('the sitemap holds every live page and none of the hidden ones', () => {
  const routes = indexableRoutes()
  for (const route of NOINDEX_ROUTES) {
    assert.ok(!routes.includes(route), `${route} should not be in the sitemap`)
  }
  for (const item of [...live(PRIMARY_NAV), ...live(FOOTER_NAV)]) {
    if (NOINDEX_ROUTES.includes(item.href)) continue
    assert.ok(routes.includes(item.href), `${item.href} is missing from the sitemap`)
  }
  assert.ok(routes.includes('/'), 'the home page is missing from the sitemap')
})

test('the home page tells a crawler the same thing it tells a reader', () => {
  // The <title>, the meta description and the WebPage JSON-LD all describe
  // one page, and a search engine reads all three. They were two different
  // pairs of English sentences until 15 Dec 2026, when the visible pair was
  // rewritten and the structured pair was not, in all six languages at once.
  for (const loc of LOCALES) {
    const meta = getUiDictionary(loc).meta.home
    const graph = homePageSchema(loc)['@graph'] as Array<Record<string, unknown>>
    const webPage = graph.find((node) => node['@type'] === 'WebPage')
    assert.ok(webPage, `${loc}: no WebPage node in the home page schema`)
    assert.equal(webPage.name, meta.title, `${loc}: schema name is not the page title`)
    assert.equal(
      webPage.description,
      meta.description,
      `${loc}: schema description is not the meta description`,
    )
  }
})

test('every indexable page sets its own canonical and description', () => {
  // Two pages sharing a description is the single most common way a small
  // site ends up competing with itself in search results.
  const seen = new Map<string, string>()
  for (const route of indexableRoutes()) {
    const page = all.find((p) => p.route === route)
    if (!page) continue
    const src = readFileSync(page.file, 'utf8')
    assert.ok(
      src.includes('description:'),
      `${route} has no meta description`,
    )
    const canonical = src.includes('canonical:')
    const match = src.match(/description:\s*\n?\s*'([^']{20,})'/)
    if (match) {
      const prev = seen.get(match[1])
      assert.equal(prev, undefined, `${route} reuses the description from ${prev}`)
      seen.set(match[1], route)
    }
    assert.ok(canonical, `${route} has no canonical URL`)
  }
})

test('llms.txt and llms-full.txt exist and never advertise noindex routes', () => {
  for (const file of ['public/llms.txt', 'public/llms-full.txt']) {
    assert.ok(existsSync(file), `${file} is missing`)
    const text = readFileSync(file, 'utf8')
    assert.ok(text.includes('https://koos-ayo.com'), `${file} missing canonical domain`)
    for (const hidden of NOINDEX_ROUTES) {
      assert.ok(
        !text.includes(`https://koos-ayo.com${hidden}`),
        `${file} leaks noindex route ${hidden}`,
      )
    }
  }
})

test('robots.ts welcomes AI search bots while blocking noindex routes', () => {
  const robotsSrc = readFileSync('src/app/robots.ts', 'utf8')
  const siteSrc = readFileSync('src/lib/site.ts', 'utf8')
  assert.ok(robotsSrc.includes('AI_SEARCH_BOTS'), 'robots.ts does not configure AI search bots')
  assert.ok(robotsSrc.includes('NOINDEX_ROUTES'), 'robots.ts must derive disallow from NOINDEX_ROUTES')
  assert.ok(robotsSrc.includes('/llms.txt'), 'robots.ts should explicitly allow /llms.txt')
  for (const bot of ['OAI-SearchBot', 'PerplexityBot', 'Claude-SearchBot', 'Google-Extended']) {
    assert.ok(siteSrc.includes(bot), `${bot} missing from AI_SEARCH_BOTS`)
  }
})

test('Schema.org structured data, manifest, and dynamic share cards are wired', () => {
  assert.ok(existsSync('src/app/opengraph-image.tsx'), 'missing opengraph-image.tsx')
  assert.ok(existsSync('src/app/twitter-image.tsx'), 'missing twitter-image.tsx')
  assert.ok(existsSync('src/app/manifest.ts'), 'missing manifest.ts')
  assert.ok(existsSync('src/components/json-ld.tsx'), 'missing json-ld.tsx')

  const layout = readFileSync('src/app/layout.tsx', 'utf8')
  assert.ok(layout.includes('siteGraphSchema'), 'root layout missing site-wide JSON-LD graph')
  assert.ok(layout.includes('/llms.txt'), 'root layout missing llms.txt alternate link')
  assert.ok(layout.includes('summary_large_image'), 'root layout missing Twitter summary_large_image card')

  for (const route of indexableRoutes()) {
    const page = all.find((p) => p.route === route)
    if (!page) continue
    const src = readFileSync(page.file, 'utf8')
    assert.ok(src.includes('JsonLd'), `${route} does not render Schema.org JSON-LD`)
  }
})
