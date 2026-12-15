import type { PatternKey, PatternProfile } from '@/lib/pattern-quiz'

export interface LocalizedOptionCopy {
  label: string
  reasonSnippet: string
}

export interface LocalizedQuestionCopy {
  situation: string
  prompt: string
  options: Record<string, LocalizedOptionCopy>
}

export type LocalizedPatternProfileCopy = Omit<
  PatternProfile,
  'key' | 'startingPatternFocus' | 'relatedGuideSlug'
>

export interface LocalizedQuizResultTemplates {
  confidenceClear: string
  confidenceBlended: string
  whyPrimarySingle: string
  whyPrimaryPair: string
  whySecondary: string
  whyMethodology: string
}

export interface LocalizedQuizBundle {
  questions: Record<string, LocalizedQuestionCopy>
  profiles: Record<PatternKey, LocalizedPatternProfileCopy>
  resultTemplates: LocalizedQuizResultTemplates
}
