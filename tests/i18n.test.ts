import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import {
  DEFAULT_LOCALE,
  LOCALE_CONFIG,
  LOCALES,
  appSignInHref,
  detectBrowserLocale,
  isLocale,
  localeAlternates,
  localePath,
  normalizeLocale,
  pseudoLocalize,
  stripLocalePrefix,
} from '../src/lib/i18n'
import { getUiDictionary } from '../src/lib/locales/ui'
import { getHomeDictionary } from '../src/lib/locales/home'
import { getPagesDictionary } from '../src/lib/locales/pages'
import {
  formatTemplate,
  getQuizDictionary,
  translateQuizOption,
} from '../src/lib/locales/quiz'
import {
  QUIZ,
  SOLO_QUESTIONS,
  resultPath,
  secondaryTendency,
  type QuizAnswers,
} from '../src/lib/quiz'
import { assessDistress, resolveSafetyTier } from '../src/lib/quiz-engine'
import { PRODUCTS } from '../src/lib/products'
import sitemap from '../src/app/sitemap'
import robots from '../src/app/robots'

function collectStrings(obj: unknown, path = ''): Array<{ path: string; value: string }> {
  if (typeof obj === 'string') return [{ path, value: obj }]
  if (Array.isArray(obj)) {
    return obj.flatMap((item, i) => collectStrings(item, `${path}[${i}]`))
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectStrings(v, path ? `${path}.${k}` : k),
    )
  }
  return []
}

test('locale registry supports all 6 languages with Tier 2 en and Tier 1 translations', () => {
  assert.deepEqual([...LOCALES], ['en', 'es', 'pt', 'et', 'it', 'yo'])
  assert.equal(DEFAULT_LOCALE, 'en')
  assert.equal(LOCALE_CONFIG.en.releaseTier, 'tier2')
  for (const loc of LOCALES) {
    if (loc !== 'en') assert.equal(LOCALE_CONFIG[loc].releaseTier, 'tier1')
    assert.ok(isLocale(loc))
    assert.equal(normalizeLocale(loc), loc)
    assert.equal(LOCALE_CONFIG[loc].dir, 'ltr')
  }
  assert.equal(isLocale('fr'), false)
  assert.equal(normalizeLocale('es-MX'), 'es')
  assert.equal(normalizeLocale('pt-BR'), 'pt')
  assert.equal(normalizeLocale('yo-NG'), 'yo')
  assert.equal(normalizeLocale('de-DE'), 'en')
})

test('URL prefixing, stripping, alternates, browser detection, and app handoff work accurately', () => {
  assert.equal(localePath('en', '/'), '/en')
  assert.equal(localePath('es', '/your-pattern'), '/es/your-pattern')
  assert.equal(localePath('yo', '/en/products/two-truths'), '/yo/products/two-truths')
  assert.equal(localePath('et', '/whatdoyouthink'), '/whatdoyouthink')

  assert.deepEqual(stripLocalePrefix('/es/products/two-truths'), {
    locale: 'es',
    path: '/products/two-truths',
  })
  assert.deepEqual(stripLocalePrefix('/yo'), { locale: 'yo', path: '/' })
  assert.deepEqual(stripLocalePrefix('/about'), { locale: null, path: '/about' })

  assert.equal(detectBrowserLocale(['fr-FR', 'es-ES', 'en-US']), 'es')
  assert.equal(detectBrowserLocale(['de-DE']), null)

  assert.equal(appSignInHref('es'), 'https://app.koos-ayo.com/signin?lang=es')
  assert.equal(
    appSignInHref('yo', { quizToken: 'abc-123' }),
    'https://app.koos-ayo.com/signin?quiz=abc-123&lang=yo',
  )

  const alts = localeAlternates('pt', '/products')
  assert.equal(alts.canonical, 'https://koos-ayo.com/pt/products')
  assert.equal(alts.languages['x-default'], 'https://koos-ayo.com/en/products')
  for (const loc of LOCALES) {
    assert.equal(
      alts.languages[loc],
      `https://koos-ayo.com/${loc}/products`,
    )
  }
})

test('pseudoLocalize expands strings by at least 30% while preserving placeholders', () => {
  const sample = 'Discover your pattern {count} of {total}'
  const pseudo = pseudoLocalize(sample)
  assert.ok(pseudo.includes('{count}'), 'placeholder {count} should stay intact')
  assert.ok(pseudo.includes('{total}'), 'placeholder {total} should stay intact')
  assert.ok(pseudo.length >= Math.round(sample.length * 1.3), 'pseudo string must expand >= 30%')
})

test('all six locale dictionaries are complete, non-empty, and obey voice & brand rules', () => {
  for (const loc of LOCALES) {
    const ui = getUiDictionary(loc)
    const home = getHomeDictionary(loc)
    const pages = getPagesDictionary(loc)
    const quiz = getQuizDictionary(loc)

    // Every planned product has a localised summary.
    for (const product of PRODUCTS) {
      assert.ok(
        pages.productsHub.products[product.slug],
        `${loc}: missing localised product summary for ${product.slug}`,
      )
    }

    // Every partnered & solo quiz question and every canonical option has a translation.
    for (const q of [...QUIZ, ...SOLO_QUESTIONS]) {
      const qCopy = quiz.questions[q.id]
      assert.ok(qCopy, `${loc}: missing quiz question copy for ${q.id}`)
      assert.ok(qCopy.text.trim().length > 0, `${loc}: empty question text for ${q.id}`)
      for (const opt of q.options) {
        const translated = translateQuizOption(quiz, q.id, opt)
        assert.ok(
          qCopy.options[opt] && translated.trim().length > 0,
          `${loc}: missing option translation for ${q.id} -> ${opt}`,
        )
      }
    }

    // Check every string across all dictionaries for voice, brand casing, and clean UTF-8.
    const allStrings = [
      ...collectStrings(ui, 'ui'),
      ...collectStrings(home, 'home'),
      ...collectStrings(pages, 'pages'),
      ...collectStrings(quiz, 'quiz'),
    ]

    for (const { path, value } of allStrings) {
      assert.ok(value.trim().length > 0, `${loc}.${path} must not be empty`)
      assert.ok(!value.includes('!'), `${loc}.${path} contains exclamation mark: ${value}`)
      assert.ok(!value.includes('\u2014'), `${loc}.${path} contains em dash: ${value}`)
      assert.ok(!value.includes('\uFFFD'), `${loc}.${path} contains replacement character`)
      const cleaned = value.replace(/\bKoos Ayo\b/g, '').replace(/\bKOOS-AYO\b/g, '')
      assert.ok(
        !/\bKoos\b/.test(cleaned),
        `${loc}.${path} misspells KooS as Koos: ${value}`,
      )
    }
  }
})

/*
 * The faith guard, in six languages.
 *
 * `tests/quiz.test.ts` already proves the English quiz never asks about faith
 * or religion: Article 9 special category data, asked on a public page before
 * anyone has read anything. Translating the quiz into five more languages
 * reintroduced the risk in five alphabets that the English regex cannot see.
 * The rule is unchanged, so the guard follows the copy. If this ever fails,
 * delete the question rather than relax the test.
 *
 * Estonian deliberately omits `palve`: it is "prayer", but `palve` is also the
 * ordinary stem of "request" (`palun`, "please"), and the Estonian copy uses it
 * in that sense. `usk` and its forms carry the religious meaning here.
 */
const BANNED_BY_LOCALE: Record<string, RegExp> = {
  en: /\b(faith|religio\w*|belief\w*|spiritual\w*|church|mosque|synagogue|temple|prayer|praying|scripture\w*|god|bible)\b/i,
  es: /\b(fe|religi\w*|creencia\w*|espiritual\w*|iglesia|mezquita|sinagoga|templo|rezar|rezo|oraci\w*|orar|escritura\w*|dios|b[ií]blia?|biblia)\b/i,
  pt: /\b(f[ée]|religi\w*|cren[çc]a\w*|espiritual\w*|igreja|mesquita|sinagoga|templo|rezar|ora[çc]\w*|orar|escritura\w*|deus|b[ií]blia)\b/i,
  it: /\b(fede|religi\w*|credenza\w*|spiritual\w*|chiesa|moschea|sinagoga|tempio|pregh\w*|pregare|scrittura\w*|dio|bibbia)\b/i,
  et: /\b(usk|usku|usul\w*|religio\w*|vaimulik\w*|vaimne\w*|kirik\w*|mošee|sünagoog\w*|tempel|jumal\w*|piibel|piibli)\b/i,
  yo: /\b(igbagbo|[ìí]gb[àá]gb[oọ]\w*|[eẹ][sṣ][ìi]n|esin|[oọ]l[oọ]run|olorun|[àa]d[úu]r[àa]|adura|[ṣs][óo][ṣs][ìi]|bibeli)\b/i,
}

test('next.config.ts route patterns list exactly the supported locales', () => {
  /*
   * `next.config.ts` cannot import from `src/lib` (it is loaded before the
   * tsconfig path aliases exist), so the locale alternation in its redirect
   * source and its noindex header is spelled out there by hand. That is the
   * one place in this repository where the locale list is duplicated, so this
   * is what keeps the copy honest: a seventh language would otherwise ship
   * with an indexable privacy notice and no /safty redirect, and nothing would
   * go red.
   */
  const config = readFileSync('next.config.ts', 'utf8')
  // Only alternations made entirely of two-letter codes: the file also holds
  // unrelated ones such as (whatdoyouthink|privacy).
  const alternations = [...config.matchAll(/\(([a-z|]{5,})\)/g)]
    .map((m) => m[1])
    .filter((alt) => alt.split('|').every((part) => /^[a-z]{2}$/.test(part)))
  assert.ok(alternations.length >= 2, 'expected the redirect and the header pattern')
  for (const alt of alternations) {
    assert.deepEqual(
      [...alt.split('|')].sort(),
      [...LOCALES].sort(),
      `next.config.ts pattern (${alt}) does not list the supported locales`,
    )
  }
})

test('every locale has a faith word list', () => {
  // Without this, adding a seventh locale silently adds an unscanned bundle.
  for (const loc of LOCALES) {
    assert.ok(
      BANNED_BY_LOCALE[loc],
      `locale ${loc} has no faith word list; add one before shipping it`,
    )
  }
})

test('no translated question, option or help text mentions faith', () => {
  let scanned = 0
  for (const loc of LOCALES) {
    const banned = BANNED_BY_LOCALE[loc]
    for (const { path, value } of collectStrings(getQuizDictionary(loc), 'quiz')) {
      scanned += 1
      assert.ok(!banned.test(value), `${loc}.${path} mentions faith: ${value}`)
    }
  }
  // A walk that found nothing proves nothing.
  assert.ok(scanned >= 1000, `only ${scanned} translated strings scanned`)
})

test('Yoruba dictionary preserves UTF-8 NFC diacritics (ẹ, ọ, ṣ, tone marks)', () => {
  const combined = [
    ...collectStrings(getUiDictionary('yo')),
    ...collectStrings(getHomeDictionary('yo')),
    ...collectStrings(getPagesDictionary('yo')),
    ...collectStrings(getQuizDictionary('yo')),
  ]
    .map((x) => x.value)
    .join(' ')

  assert.equal(combined, combined.normalize('NFC'), 'Yoruba strings must be NFC-normalized')
  assert.ok(/[ẹọṣẸỌṢ]/.test(combined), 'Yoruba dictionary must include subdot diacritics')
  assert.ok(/[àáèéìíòóùúÀÁÈÉÌÍÒÓÙÚ]/.test(combined), 'Yoruba dictionary must include tone marks')
})

test('quiz scoring, distress assessment, and safety-tier routing remain invariant across all 6 locales', () => {
  const highDistressAnswers: QuizAnswers = {
    together: ['In a relationship'],
    state: ['Harder than it has been'],
    escalates: ['Almost always'],
    reaction: ['Go quiet, or walk away'],
    trigger: ['Feeling unheard'],
    hardest: ['Saying what I need without it starting something'],
    repair: ['It stays in the air for days'],
    strength: ['Not sure right now'],
    when: ['Before I send a message I might regret'],
  }

  const basePath = resultPath(highDistressAnswers)
  const baseSecondary = secondaryTendency(highDistressAnswers, basePath)
  const baseDistress = assessDistress(highDistressAnswers)
  const baseTier = resolveSafetyTier(baseDistress, 'unset')

  assert.equal(basePath, 'beforeYouSend')
  assert.ok(baseDistress.reasons.length > 0, 'elevated distress should include reasons')
  assert.equal(baseTier, 'wellbeing_check')
  assert.equal(resolveSafetyTier(baseDistress, 'concern'), 'safety_first')

  // Translating displayed labels for any locale must never alter the canonical answers or outputs.
  const canonicalWhen = highDistressAnswers.when?.[0] ?? ''
  for (const loc of LOCALES) {
    const dict = getQuizDictionary(loc)
    const rendered = translateQuizOption(dict, 'when', canonicalWhen)
    assert.ok(rendered.length > 0)
    assert.equal(resultPath(highDistressAnswers), basePath)
    assert.equal(secondaryTendency(highDistressAnswers, basePath), baseSecondary)
    assert.equal(
      resolveSafetyTier(assessDistress(highDistressAnswers), 'unset'),
      baseTier,
    )
  }

  assert.equal(formatTemplate('{current} of {total}', { current: 2, total: 12 }), '2 of 12')
})

test('multilingual sitemap and robots cover all six languages and never leak noindex routes', () => {
  const entries = sitemap()
  assert.ok(entries.length >= 6 * 20, 'sitemap should cover every route in all 6 languages')
  for (const loc of LOCALES) {
    assert.ok(
      entries.some((e) => e.url === `https://koos-ayo.com/${loc}`),
      `sitemap missing /${loc} home entry`,
    )
    assert.ok(
      entries.some((e) => e.url === `https://koos-ayo.com/${loc}/your-pattern`),
      `sitemap missing /${loc}/your-pattern entry`,
    )
  }
  for (const entry of entries) {
    assert.ok(!entry.url.includes('/privacy'), `sitemap leaked privacy: ${entry.url}`)
    assert.ok(!entry.url.includes('/whatdoyouthink'), `sitemap leaked survey: ${entry.url}`)
    assert.ok(entry.alternates?.languages?.['x-default'], `missing x-default on ${entry.url}`)
  }

  const robotRules = robots()
  const firstRule = Array.isArray(robotRules.rules) ? robotRules.rules[0] : robotRules.rules
  const disallow = Array.isArray(firstRule.disallow)
    ? firstRule.disallow
    : [firstRule.disallow ?? '']
  for (const loc of LOCALES) {
    assert.ok(
      disallow.includes(`/${loc}/privacy`),
      `robots.txt missing disallow for /${loc}/privacy`,
    )
  }
})
