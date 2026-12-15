import {
  PATTERN_PROFILES,
  PATTERN_QUIZ_QUESTIONS,
  scorePatternQuiz,
  type PatternKey,
  type PatternOption,
  type PatternProfile,
  type PatternQuizAnswers,
  type PatternQuizQuestion,
  type PatternQuizResult,
} from '@/lib/pattern-quiz'
import {
  DEFAULT_LOCALE,
  normalizeLocale,
  pseudoLocalize,
  type Locale,
} from '@/lib/i18n'
import { formatTemplate as formatMessage } from '@/lib/locales/quiz'
import { pseudoLocalizeObject } from './pseudo-object'
import { ES_QUIZ } from './es'
import { ET_QUIZ } from './et'
import { IT_QUIZ } from './it'
import { PT_QUIZ } from './pt'
import type { LocalizedQuizBundle } from './types'
import { YO_QUIZ } from './yo'

export const QUIZ_BUNDLES: Partial<Record<Locale, LocalizedQuizBundle>> = {
  es: ES_QUIZ,
  pt: PT_QUIZ,
  et: ET_QUIZ,
  it: IT_QUIZ,
  yo: YO_QUIZ,
}

/**
 * Returns the 12 quiz questions with immutable IDs (q1..q12, q1_w..q12_e) and
 * immutable pattern mappings preserved identically across every locale.
 */
export function getLocalizedQuizQuestions(
  locale: Locale | string = DEFAULT_LOCALE,
  options?: { pseudo?: boolean },
): PatternQuizQuestion[] {
  const resolved = normalizeLocale(locale)
  const bundle = QUIZ_BUNDLES[resolved]

  const mapped = PATTERN_QUIZ_QUESTIONS.map((baseQ) => {
    const locQ = bundle?.questions[baseQ.id]
    const localizedOptions = baseQ.options.map((baseOpt) => {
      const locOpt = locQ?.options[baseOpt.id]
      return {
        ...baseOpt,
        label: locOpt?.label ?? baseOpt.label,
        reasonSnippet: locOpt?.reasonSnippet ?? baseOpt.reasonSnippet,
      }
    }) as [
      PatternOption,
      PatternOption,
      PatternOption,
      PatternOption,
      PatternOption,
    ]

    return {
      ...baseQ,
      situation: locQ?.situation ?? baseQ.situation,
      prompt: locQ?.prompt ?? baseQ.prompt,
      options: localizedOptions,
    }
  })

  if (!options?.pseudo) return mapped

  return mapped.map((q) => ({
    ...q,
    situation: pseudoLocalize(q.situation),
    prompt: pseudoLocalize(q.prompt),
    options: q.options.map((opt) => ({
      ...opt,
      label: pseudoLocalize(opt.label),
      reasonSnippet: pseudoLocalize(opt.reasonSnippet),
    })) as [
      PatternOption,
      PatternOption,
      PatternOption,
      PatternOption,
      PatternOption,
    ],
  }))
}

export function getLocalizedPatternProfile(
  key: PatternKey,
  locale: Locale | string = DEFAULT_LOCALE,
  options?: { pseudo?: boolean },
): PatternProfile {
  const resolved = normalizeLocale(locale)
  const base = PATTERN_PROFILES[key]
  const loc = QUIZ_BUNDLES[resolved]?.profiles[key]

  const merged: PatternProfile = loc
    ? {
        ...base,
        ...loc,
        key: base.key,
        startingPatternFocus: base.startingPatternFocus,
        relatedGuideSlug: base.relatedGuideSlug,
      }
    : base

  if (!options?.pseudo) return merged

  return {
    ...merged,
    title: pseudoLocalize(merged.title),
    gentleHeadline: pseudoLocalize(merged.gentleHeadline),
    shortLabel: pseudoLocalize(merged.shortLabel),
    summary: pseudoLocalize(merged.summary),
    whatItLooksLike: merged.whatItLooksLike.map(pseudoLocalize),
    commonTriggers: merged.commonTriggers.map(pseudoLocalize),
    communicationImpact: pseudoLocalize(merged.communicationImpact),
    practicalAdjustment: pseudoLocalizeObject(merged.practicalAdjustment),
  }
}

/**
 * Scores the 12-question quiz using the EXACT invariant core scoring engine
 * (`scorePatternQuiz`) and renders the result copy in the requested locale
 * using grammar-safe templates so scores, rankings, and confidence levels are
 * mathematically identical across every language.
 */
export function scorePatternQuizLocalized(
  answers: PatternQuizAnswers,
  locale: Locale | string = DEFAULT_LOCALE,
  options?: { pseudo?: boolean },
): PatternQuizResult {
  const coreResult = scorePatternQuiz(answers)
  const resolved = normalizeLocale(locale)
  const bundle = QUIZ_BUNDLES[resolved]

  if (!bundle && !options?.pseudo) {
    return coreResult
  }

  const primary = getLocalizedPatternProfile(
    coreResult.primary.key,
    resolved,
    options,
  )
  const secondary = getLocalizedPatternProfile(
    coreResult.secondary.key,
    resolved,
    options,
  )

  if (!bundle) {
    return {
      ...coreResult,
      primary,
      secondary,
      confidenceNote: pseudoLocalize(coreResult.confidenceNote),
      whyThisResult: coreResult.whyThisResult.map(pseudoLocalize),
    }
  }

  const localizedQuestions = getLocalizedQuizQuestions(resolved)
  const snippetsByPattern: Record<PatternKey, string[]> = {
    protective_withdrawal: [],
    quick_defence: [],
    urgent_pursuit: [],
    quiet_appeasement: [],
    heat_escalation: [],
  }

  for (const question of localizedQuestions) {
    const selection = answers[question.id]
    if (!selection?.primaryOptionId) continue
    const primaryOpt = question.options.find(
      (opt) => opt.id === selection.primaryOptionId,
    )
    if (primaryOpt) {
      snippetsByPattern[primaryOpt.pattern].push(primaryOpt.reasonSnippet)
    }
    if (
      selection.secondaryOptionId &&
      selection.secondaryOptionId !== selection.primaryOptionId
    ) {
      const secondaryOpt = question.options.find(
        (opt) => opt.id === selection.secondaryOptionId,
      )
      if (secondaryOpt) {
        snippetsByPattern[secondaryOpt.pattern].push(secondaryOpt.reasonSnippet)
      }
    }
  }

  const tpl = bundle.resultTemplates
  const confidenceNoteRaw = formatMessage(
    coreResult.confidenceLevel === 'clear'
      ? tpl.confidenceClear
      : tpl.confidenceBlended,
    {
      primary: primary.shortLabel.toLowerCase(),
      secondary: secondary.shortLabel.toLowerCase(),
    },
  )

  const uniquePrimary = Array.from(
    new Set(snippetsByPattern[coreResult.primary.key]),
  ).slice(0, 2)
  const uniqueSecondary = Array.from(
    new Set(snippetsByPattern[coreResult.secondary.key]),
  ).slice(0, 1)

  const whyThisResultRaw: string[] = []
  if (uniquePrimary.length >= 2) {
    whyThisResultRaw.push(
      formatMessage(tpl.whyPrimaryPair, {
        snippet1: uniquePrimary[0],
        snippet2: uniquePrimary[1],
      }),
    )
  } else if (uniquePrimary.length === 1) {
    whyThisResultRaw.push(
      formatMessage(tpl.whyPrimarySingle, { snippet1: uniquePrimary[0] }),
    )
  }

  if (
    uniqueSecondary.length > 0 &&
    coreResult.scores[coreResult.secondary.key] > 0
  ) {
    whyThisResultRaw.push(
      formatMessage(tpl.whySecondary, {
        secondary: secondary.title.toLowerCase(),
        snippet: uniqueSecondary[0],
      }),
    )
  }
  whyThisResultRaw.push(tpl.whyMethodology)

  return {
    ...coreResult,
    primary,
    secondary,
    confidenceNote: options?.pseudo
      ? pseudoLocalize(confidenceNoteRaw)
      : confidenceNoteRaw,
    whyThisResult: options?.pseudo
      ? whyThisResultRaw.map(pseudoLocalize)
      : whyThisResultRaw,
  }
}
