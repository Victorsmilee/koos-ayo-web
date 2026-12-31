'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LanguageSelector from '@/components/language-selector'
import { useLocale } from '@/components/locale-provider'
import OptionRow from '@/components/option-row'
import QuietSound from '@/components/quiet-sound'
import QuizMark from '@/components/quiz-mark'
import QuizReflectionExercise from '@/components/quiz-reflection-exercise'
import QuizSafetyPanel from '@/components/quiz-safety-panel'
import Tier1Disclosure from '@/components/tier1-disclosure'
import { ButtonArrow, ctaClass } from '@/components/ui/button'
import {
  quizAbandoned,
  quizCompleted,
  quizFeedbackSubmitted,
  quizStarted,
  resultsViewed,
  safetyResourcesOpened,
  signInCtaClicked,
  type QuizFeedbackRating,
} from '@/lib/events'
import { VARIANT_PARAM, variantFromParam, type VariantId } from '@/lib/experiments'
import {
  QUIZ_DRAFT_STORAGE_KEY,
  localePath,
  type Locale,
} from '@/lib/i18n'
import {
  formatTemplate,
  getQuizDictionary,
  translateQuizOption,
} from '@/lib/locales/quiz'
import { getLocalizedQuizQuestions } from '@/lib/locales/pattern'
import { getUiDictionary } from '@/lib/locales/ui'
import {
  APP_HINT_PARAM,
  APP_HINT_VALUE,
  APP_LOGIN_CTA,
  APP_LOGIN_PROMPT,
  APP_MODE_CREATE,
  APP_MODE_LOGIN,
  APP_MODE_PARAM,
  APP_SIGNIN,
  SAFETY_HREF,
} from '@/lib/nav'
import { appNextForPlan, readPlanLink, type PlanLink } from '@/lib/plan-link'
import {
  PATHS,
  isSolo,
  questionsFor,
  QUESTIONS,
  SCENARIO_BASE_LABELS,
  resultPath,
  secondaryTendency,
  whyYouGotThis,
  type PathId,
  type QuizAnswers,
} from '@/lib/quiz'
import {
  REFINEMENT_ANGLES,
  assessDistress,
  buildExerciseConfig,
  buildPatternMirror,
  coachingStyleFromAnswers,
  resolveSafetyTier,
  type RefinementAngleId,
  type SafetyCheckChoice,
} from '@/lib/quiz-engine'
import { complete, saveProgress } from './actions'

/**
 * One question per screen, four or five options, calm single-tap advance on
 * single-choice questions and "Choose up to two/three" where co-occurring
 * answers add real clarity.
 *
 * WHY NO NEXT BUTTON on single-select. Tapping an option and then tapping Next
 * is two actions to express one decision, and across a dozen screens that is
 * twice as many taps as there are decisions. The screens that do carry a
 * button are the ones where the answer is not complete until you say so:
 * multi-select, the safety check, and the consent screen.
 *
 * WHY THE ADVANCE IS DELAYED. Roughly a third of a second, so the option can
 * be seen to select before the screen changes. Without it the tap feels like
 * it did nothing and people tap twice. It is skipped entirely under
 * prefers-reduced-motion, where the honest thing is to move at once.
 *
 * STATE LIVES HERE, NOT ON THE SERVER. Answers are held in React and saved in
 * the background. A failed save never blocks anyone: they keep their answers
 * and keep going, which is the lesson the survey learned the expensive way
 * when a refresh deleted them.
 *
 * CANONICAL INVARIANT
 * Answers, question IDs, scoring, distress detection, and Supabase payloads
 * remain strictly canonical English tokens. Only the display layer is localised
 * across all 6 marketing languages. Mid-quiz language switches persist a short
 * sessionStorage draft (never including safetyChoice) so zero progress is lost.
 */

type Step = 'consent' | number | 'result'

type QuizLanguageDraft = {
  step: Step
  answers: QuizAnswers
  path: PathId | null
  claimToken: string | null
  feedback: QuizFeedbackRating | null
  refinement: RefinementAngleId
  focusBoundaries: boolean
  /** The plan card that sent them here, so a language switch keeps it. */
  planLink?: PlanLink | null
  savedAt: number
}

const DRAFT_MAX_AGE_MS = 30 * 60 * 1000

const CONSENT_COPY: Record<
  Locale,
  {
    title: string
    subtitle: string
    cardLead: string
    bullets: readonly [string, string, string]
    privacyLink: string
    startCta: string
    startFoot: string
    seeResultCta: string
    multiOneEnough: string
    progressLabel: string
    footerSafetyPrompt: string
    footerSafetyLink: string
    notRightNow: string
    showSaveOptions: string
    dismissedNote: string
    connectAccountCta: string
    safetyLaterLink: string
  }
> = {
  en: {
    title: 'A few questions about what happens when you disagree',
    subtitle:
      'About two minutes. At the end you see a plain-language reflection of your pattern, why it matched your answers, and one private exercise to try before creating an account.',
    cardLead:
      'We keep your answers so KooS can be useful to you from the first day, and so we can ask you the hard one again later and show you what changed.',
    bullets: [
      'No name, no email, unless you give one at the end.',
      'No advertising, nothing sold.',
      'You can ask us to delete it at any time at hello@koos-ayo.com.',
    ],
    privacyLink: 'How we handle your answers',
    startCta: 'I agree, start',
    startFoot: 'Starting is how you agree. Nothing is stored before you do.',
    seeResultCta: 'See where to start',
    multiOneEnough: 'One choice is enough to continue',
    progressLabel: 'How far through you are',
    footerSafetyPrompt: 'Feeling unsafe or in immediate danger?',
    footerSafetyLink: 'Free confidential safety resources',
    notRightNow: 'Not right now',
    showSaveOptions: 'Show save options',
    dismissedNote: 'No problem. Your reflection stays right here while this tab is open.',
    connectAccountCta: 'Connect this to your account',
    safetyLaterLink: 'If you ever want to save this privately later',
  },
  es: {
    title: 'Algunas preguntas sobre lo que pasa cuando hay un desacuerdo',
    subtitle:
      'Unos dos minutos. Al final verás un reflejo claro de tu patrón, por qué coincide con tus respuestas y un ejercicio privado antes de crear una cuenta.',
    cardLead:
      'Guardamos tus respuestas para que KooS pueda serte útil desde el primer día y mostrarte qué cambia con el tiempo.',
    bullets: [
      'Sin nombre ni correo, salvo que decidas crear una cuenta al final.',
      'Sin publicidad y sin venta de datos.',
      'Puedes pedir su eliminación en cualquier momento escribiendo a hello@koos-ayo.com.',
    ],
    privacyLink: 'Cómo tratamos tus respuestas',
    startCta: 'Acepto, empezar',
    startFoot: 'Al empezar aceptas estas condiciones. No se guarda nada antes.',
    seeResultCta: 'Ver por dónde empezar',
    multiOneEnough: 'Con una opción basta para continuar',
    progressLabel: 'Tu progreso en el cuestionario',
    footerSafetyPrompt: '¿Te sientes en peligro o inseguro ahora mismo?',
    footerSafetyLink: 'Recursos gratuitos y confidenciales de seguridad',
    notRightNow: 'Ahora no',
    showSaveOptions: 'Mostrar opciones para guardar',
    dismissedNote: 'Sin problema. Tu reflexión sigue aquí mientras esta pestaña esté abierta.',
    connectAccountCta: 'Conectar esto con tu cuenta',
    safetyLaterLink: 'Si más adelante quieres guardar esto en privado',
  },
  pt: {
    title: 'Algumas perguntas sobre o que acontece quando vocês discordam',
    subtitle:
      'Cerca de dois minutos. No fim, você vê um reflexo claro do seu padrão, por que ele corresponde às suas respostas e um exercício privado antes de criar conta.',
    cardLead:
      'Guardamos as suas respostas para que o KooS seja útil desde o primeiro dia e possa mostrar o que muda com o tempo.',
    bullets: [
      'Sem nome e sem e-mail, a menos que você escolha informar no final.',
      'Sem anúncios e sem venda de dados.',
      'Você pode pedir a exclusão a qualquer momento em hello@koos-ayo.com.',
    ],
    privacyLink: 'Como tratamos as suas respostas',
    startCta: 'Concordo, começar',
    startFoot: 'Começar é a forma de concordar. Nada é guardado antes disso.',
    seeResultCta: 'Ver por onde começar',
    multiOneEnough: 'Uma escolha já basta para continuar',
    progressLabel: 'Seu progresso',
    footerSafetyPrompt: 'Sente-se inseguro ou em perigo imediato?',
    footerSafetyLink: 'Recursos gratuitos e confidenciais de segurança',
    notRightNow: 'Agora não',
    showSaveOptions: 'Mostrar opções para guardar',
    dismissedNote: 'Sem problema. A sua reflexão continua aqui enquanto este separador estiver aberto.',
    connectAccountCta: 'Ligar isto à sua conta',
    safetyLaterLink: 'Se quiser guardar isto em privado mais tarde',
  },
  et: {
    title: 'Mõned küsimused selle kohta, mis juhtub lahkarvamuste ajal',
    subtitle:
      'Umbes kaks minutit. Lõpus näed selget peegeldust oma mustrist, miks see sinu vastustega sobib, ja üht privaatset harjutust enne konto loomist.',
    cardLead:
      'Hoiame sinu vastused alles selleks, et KooS saaks sulle esimesest päevast abiks olla ja näidata, mis ajaga muutub.',
    bullets: [
      'Nime ega e-posti ei küsita, kui sa ise lõpus kontot ei loo.',
      'Ei mingit reklaami ega andmete müüki.',
      'Võid igal ajal paluda andmete kustutamist aadressil hello@koos-ayo.com.',
    ],
    privacyLink: 'Kuidas me sinu vastuseid käsitleme',
    startCta: 'Nõustun, alusta',
    startFoot: 'Alustamine tähendab nõustumist. Enne seda ei salvestata midagi.',
    seeResultCta: 'Vaata, kust alustada',
    multiOneEnough: 'Jätkamiseks piisab ühest valikust',
    progressLabel: 'Sinu edenemine',
    footerSafetyPrompt: 'Kas tunned end ebaturvaliselt või vahetus ohus?',
    footerSafetyLink: 'Tasuta ja konfidentsiaalne turvaabi',
    notRightNow: 'Mitte praegu',
    showSaveOptions: 'Näita salvestamise valikuid',
    dismissedNote: 'Pole probleemi. Sinu peegeldus jääb siia, kuni see vahekaart on avatud.',
    connectAccountCta: 'Ühenda see oma kontoga',
    safetyLaterLink: 'Kui soovid selle hiljem privaatselt salvestada',
  },
  it: {
    title: 'Alcune domande su ciò che accade quando siete in disaccordo',
    subtitle:
      'Circa due minuti. Alla fine vedrai un riflesso chiaro del tuo schema, perché corrisponde alle tue risposte e un esercizio privato prima di creare un account.',
    cardLead:
      'Conserviamo le tue risposte affinché KooS ti sia utile fin dal primo giorno e possa mostrarti cosa cambia nel tempo.',
    bullets: [
      'Nessun nome né email, a meno che tu non scelga di inserirli alla fine.',
      'Nessuna pubblicità, nessuna vendita di dati.',
      'Puoi chiedere la cancellazione in qualsiasi momento scrivendo a hello@koos-ayo.com.',
    ],
    privacyLink: 'Come trattiamo le tue risposte',
    startCta: 'Accetto, inizia',
    startFoot: 'Iniziare significa accettare. Nulla viene salvato prima.',
    seeResultCta: 'Scopri da dove iniziare',
    multiOneEnough: 'Basta una scelta per continuare',
    progressLabel: 'Il tuo avanzamento',
    footerSafetyPrompt: 'Ti senti insicuro o in pericolo immediato?',
    footerSafetyLink: 'Risorse di sicurezza gratuite e riservate',
    notRightNow: 'Non ora',
    showSaveOptions: 'Mostra opzioni di salvataggio',
    dismissedNote: 'Nessun problema. La tua riflessione resta qui finché questa scheda è aperta.',
    connectAccountCta: 'Collega al tuo account',
    safetyLaterLink: 'Se vorrai salvarlo in privato più avanti',
  },
  yo: {
    title: 'Ìbéèrè díẹ̀ nípa ohun tó máa ń ṣẹlẹ̀ nígbà tí èdèkòyédè bá dé',
    subtitle:
      'Nǹkan bí ìṣẹ́jú méjì. Ní ìparí, ìwọ yóò rí àfihàn kedere ti àṣà rẹ, ìdí tí ó fi bá ìdáhùn rẹ mu, àti ìdánrawò àṣírí kan kí o tó ṣẹ̀dá àkọọ́lẹ̀.',
    cardLead:
      'A tọ́jú àwọn ìdáhùn rẹ kí KooS lè wúlò fún ọ láti ọjọ́ àkọ́kọ́, kí ó sì fi ohun tó yí padà hàn ọ́.',
    bullets: [
      'Kò sí orúkọ tàbí ìméèlì, àyàfi bí o bá fúnni ní ìparí.',
      'Kò sí ìpolówó, kò sí títà dátà.',
      'O lè béèrè fún píparẹ́ rẹ̀ nígbàkígbà ní hello@koos-ayo.com.',
    ],
    privacyLink: 'Bí a ṣe ń tọ́jú àwọn ìdáhùn rẹ',
    startCta: 'Mo gbà, bẹ̀rẹ̀',
    startFoot: 'Bíbẹ̀rẹ̀ ni ọ̀nà tí o fi ń gbà. A kò tọ́jú ohunkóhun ṣáájú èyí.',
    seeResultCta: 'Wo ibi tí o lè bẹ̀rẹ̀',
    multiOneEnough: 'Àṣàyàn kan ti tó láti tẹ̀síwájú',
    progressLabel: 'Ìlọsíwájú rẹ',
    footerSafetyPrompt: 'Ǹjẹ́ o rò pé o wà nínú ewu lọ́wọ́lọ́wọ́?',
    footerSafetyLink: 'Àwọn ohun èlò ààbò ọ̀fẹ́ àti àṣírí',
    notRightNow: 'Kì í ṣe báyìí',
    showSaveOptions: 'Fi àwọn àṣàyàn ìfipamọ́ hàn',
    dismissedNote: 'Kò sí ìṣòro. Àyẹ̀wò rẹ wà níbí níwọ̀n ìgbà tí táàbù yìí bá ṣí.',
    connectAccountCta: 'So èyí pọ̀ mọ́ àkọọ́lẹ̀ rẹ',
    safetyLaterLink: 'Tí o bá fẹ́ tọ́jú èyí ní àṣírí nígbà míì',
  },
}

export default function QuizClient() {
  const { locale, pseudo } = useLocale()
  const quizDict = getQuizDictionary(locale, pseudo)
  /* The twelve scenarios, in this locale, keyed by question id. */
  const LOCALIZED_SCENARIOS = useMemo(
    () =>
      Object.fromEntries(
        getLocalizedQuizQuestions(locale, { pseudo }).map((q) => [q.id, q]),
      ),
    [locale, pseudo],
  )
  const uiDict = getUiDictionary(locale, pseudo)
  const consentCopy = CONSENT_COPY[locale]

  const [step, setStep] = useState<Step>('consent')
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [path, setPath] = useState<PathId | null>(null)
  const [claimToken, setClaimToken] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [fromApp, setFromApp] = useState(false)
  // The plan card on /pricing that sent them here, if any. See lib/plan-link.
  const [planLink, setPlanLink] = useState<PlanLink | null>(null)
  // The home page headline that sent this visitor, if any. State for render,
  // a ref for the save callbacks, which are memoised and would read a stale
  // value otherwise.
  const [variant, setVariantState] = useState<VariantId | undefined>(undefined)
  const variantRef = useRef<VariantId | undefined>(undefined)
  const setVariant = (v: VariantId | undefined) => {
    variantRef.current = v
    setVariantState(v)
  }
  const [feedback, setFeedback] = useState<QuizFeedbackRating | null>(null)
  const [refinement, setRefinement] = useState<RefinementAngleId>('default')
  const [safetyChoice, setSafetyChoice] = useState<SafetyCheckChoice>('unset')
  const [focusBoundaries, setFocusBoundaries] = useState(false)
  const [handoffDismissed, setHandoffDismissed] = useState(false)
  /* The result is read through one of two lenses. "pattern" is what you do,
     "helps" is what to do about it. Tab 2 carries the recommendation and the
     account handoff, so tab 1 must never be a dead end: it closes with a
     handover button. helpsSeen only clears the unread dot. */
  const [resultTab, setResultTab] = useState<'pattern' | 'helps'>('pattern')
  const [helpsSeen, setHelpsSeen] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const heading = useRef<HTMLHeadingElement | null>(null)

  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Restore any mid-quiz language-switch draft once on mount and immediately clear it.
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(QUIZ_DRAFT_STORAGE_KEY)
      if (!raw) return
      window.sessionStorage.removeItem(QUIZ_DRAFT_STORAGE_KEY)
      const parsed = JSON.parse(raw) as Partial<QuizLanguageDraft>
      if (
        typeof parsed.savedAt !== 'number' ||
        Date.now() - parsed.savedAt > DRAFT_MAX_AGE_MS
      ) {
        return
      }
      if (parsed.answers && typeof parsed.answers === 'object') {
        setAnswers(parsed.answers)
      }
      if (parsed.path) setPath(parsed.path)
      if (typeof parsed.claimToken === 'string') setClaimToken(parsed.claimToken)
      if (parsed.feedback) setFeedback(parsed.feedback)
      if (parsed.refinement) setRefinement(parsed.refinement)
      if (typeof parsed.focusBoundaries === 'boolean') {
        setFocusBoundaries(parsed.focusBoundaries)
      }
      if (parsed.planLink) setPlanLink(readPlanLink(`plan=${parsed.planLink.plan}&period=${parsed.planLink.period}`))
      if (
        parsed.step === 'consent' ||
        parsed.step === 'result' ||
        typeof parsed.step === 'number'
      ) {
        setStep(parsed.step)
      }
    } catch {
      // sessionStorage unavailable or corrupted, start clean
    }
  }, [])

  const saveDraftBeforeSwitch = useCallback(() => {
    try {
      const draft: QuizLanguageDraft = {
        step,
        answers,
        path,
        claimToken,
        feedback,
        refinement,
        focusBoundaries,
        planLink,
        savedAt: Date.now(),
      }
      window.sessionStorage.setItem(QUIZ_DRAFT_STORAGE_KEY, JSON.stringify(draft))
    } catch {
      // ignore storage errors
    }
  }, [step, answers, path, claimToken, feedback, refinement, focusBoundaries, planLink])

  // Move focus to the new question. Without this a screen reader stays where
  // the old option was and never announces that the question changed.
  useEffect(() => {
    heading.current?.focus()
  }, [step])

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

  /*
   * True when the app sent this person here, which means they already have an
   * account and "Create an account" is the wrong thing to say to them.
   * See APP_HINT_PARAM in lib/nav.
   *
   * Read from `window.location.search` rather than `useSearchParams`, which
   * would need a Suspense boundary around the whole quiz. It is read in an
   * effect because it is a client-only value: rendering it during the server
   * pass would mismatch on hydration.
   *
   * Defaults to false, so a reader who arrives with no hint sees exactly what
   * they saw before. The hint can only soften the ask, never add one.
   */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setFromApp(params.get(APP_HINT_PARAM) === APP_HINT_VALUE)
    // Which home page headline sent them, from the quiz link. Held in memory
    // for this visit only, never stored on the device (24 Dec 2026).
    setVariant(variantFromParam(params.get(VARIANT_PARAM)))
    // The plan card that sent them, if any. Only replaces a restored one when
    // the link itself names a plan.
    const fromCard = readPlanLink(params)
    if (fromCard) setPlanLink(fromCard)
  }, [])

  /*
   * Draws the eye to the starting point once, one frame after the result
   * mounts, so the transition has a start state to move from, and records
   * privacy-safe funnel completion visibility.
   *
   * NOT a pulse. Anything that moves on a loop for more than five seconds has
   * to come with a way to stop it (WCAG 2.2.2), it reads as an advertisement
   * on a page about something personal, and attention that is demanded
   * continuously stops being attention after the second repeat. One movement
   * does the same job and then leaves the person alone to read. Under
   * prefers-reduced-motion the classes do not animate and the card is simply
   * there.
   */
  useEffect(() => {
    if (step !== 'result') return
    resultsViewed()
    const id = setTimeout(() => setRevealed(true), 250)
    return () => clearTimeout(id)
  }, [step])

  /*
   * Someone who leaves part-way is counted once, with the question number and
   * nothing else, as /privacy describes. `pagehide` covers a closed tab and a
   * link off the site; the clean-up covers a link to another page here.
   */
  const stoppedAt = useRef<number | null>(null)
  useEffect(() => {
    stoppedAt.current = typeof step === 'number' && !busy ? step + 1 : null
  }, [step, busy])
  useEffect(() => {
    const report = () => {
      if (stoppedAt.current === null) return
      quizAbandoned(stoppedAt.current)
      stoppedAt.current = null
    }
    window.addEventListener('pagehide', report)
    return () => {
      window.removeEventListener('pagehide', report)
      report()
    }
  }, [])

  const questions = questionsFor(answers)
  const total = questions.length
  const index = typeof step === 'number' ? step : 0
  const question = questions[Math.min(index, total - 1)]

  const advance = useCallback(
    (next: QuizAnswers, from: number) => {
      const length = questionsFor(next).length
      const done = from + 1 >= length
      const go = () => {
        if (done) {
          setBusy(true)
          quizCompleted(length)
          complete({ answers: next, questionIndex: length, variant: variantRef.current })
            .then((r) => {
              setPath((r.path as PathId) ?? resultPath(next))
              setClaimToken(r.claimToken ?? null)
              setStep('result')
            })
            .catch(() => {
              // Network or server-action failure must never trap someone on
              // the last question. Compute the path locally with no claim token.
              setPath(resultPath(next))
              setClaimToken(null)
              setStep('result')
            })
            .finally(() => setBusy(false))
        } else {
          setStep(from + 1)
          // Fire and forget: the answer is already in React, and a save that
          // fails must not stop anyone finishing.
          void saveProgress({ answers: next, questionIndex: from + 1, variant: variantRef.current }).catch(() => {})
        }
      }
      if (reduced) go()
      else timer.current = setTimeout(go, 320)
    },
    [reduced],
  )

  function choose(_optionId: string, canonicalValue: string) {
    const q = question
    if (q.multiple) {
      const current = answers[q.id] ?? []
      const has = current.includes(canonicalValue)
      const limit = q.maxSelections ?? q.options.length
      if (!has && current.length >= limit) return
      setAnswers({
        ...answers,
        [q.id]: has
          ? current.filter((v) => v !== canonicalValue)
          : [...current, canonicalValue],
      })
      return
    }
    const next = { ...answers, [q.id]: [canonicalValue] }
    setAnswers(next)
    advance(next, index)
  }

  function submitFeedback(rating: QuizFeedbackRating) {
    setFeedback(rating)
    quizFeedbackSubmitted(rating)
  }

  const feedbackOptions: readonly { rating: QuizFeedbackRating; label: string }[] = [
    { rating: 'yes', label: locale === 'en' ? 'Yes' : quizDict.ui.accuracyOptions.yes },
    { rating: 'partly', label: quizDict.ui.accuracyOptions.partly },
    { rating: 'not_really', label: quizDict.ui.accuracyOptions.notReally },
  ]

  /* ------------------------------- consent ------------------------------- */

  if (step === 'consent') {
    return (
      <Shell
        progress={0}
        locale={locale}
        progressLabel={consentCopy.progressLabel}
        footerSafetyPrompt={consentCopy.footerSafetyPrompt}
        footerSafetyLink={consentCopy.footerSafetyLink}
        eyebrow={quizDict.ui.eyebrow}
        onBeforeLanguageSwitch={saveDraftBeforeSwitch}
      >
        <QuizMark className="mx-auto mb-7 h-20 w-auto sm:h-24" />

        <h1
          ref={heading}
          tabIndex={-1}
          className="text-center font-serif text-3xl leading-tight focus-visible:[outline:none] sm:text-4xl"
        >
          {consentCopy.title}
        </h1>
        <p className="mt-4 text-center text-base text-muted">
          {consentCopy.subtitle}
        </p>

        <div className="mt-8 rounded-koos border border-line bg-surface p-5 text-sm">
          <p className="text-ink">{consentCopy.cardLead}</p>
          <ul className="mt-3 space-y-1.5 text-muted">
            {consentCopy.bullets.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-3 text-muted">
            <Link
              href={localePath(locale, '/privacy')}
              className="text-accent underline underline-offset-4"
            >
              {consentCopy.privacyLink}
            </Link>
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            // Until 24 Dec 2026 this reported 'a' for everyone, so the
            // dashboard could not compare the two headlines at all.
            quizStarted(variant ?? 'a')
            setStep(0)
          }}
          className={ctaClass('primary', 'mt-8 w-full')}
        >
          <span>{consentCopy.startCta}</span>
          <ButtonArrow />
        </button>
        <p className="mt-3 text-center text-sm text-muted">
          {consentCopy.startFoot}
        </p>
      </Shell>
    )
  }

  /* -------------------------------- result ------------------------------- */

  if (step === 'result' && path) {
    const p = PATHS[path]
    const solo = isSolo(answers)
    const primaryProfile = quizDict.profiles[path]
    const secondaryId = secondaryTendency(answers, path)
    const secondaryProfile = quizDict.profiles[secondaryId]
    const reasons = whyYouGotThis(answers, path)

    const mirror = buildPatternMirror(answers, path, refinement)
    const distress = assessDistress(answers)
    const safetyTier = resolveSafetyTier(distress, safetyChoice)
    /* In safety-first mode section 5 is suppressed, so there is no second
       lens to switch to, and nothing should be behind a tap. Render flat. */
    const tabbed = safetyTier !== 'safety_first'
    const showHelps = () => {
      setResultTab('helps')
      setHelpsSeen(true)
    }
    const initialStyle = coachingStyleFromAnswers(answers)
    const rawStyleAnswer = solo ? null : (answers.guide ?? [])[0] ?? null
    const styleLabelFromQuiz = rawStyleAnswer
      ? translateQuizOption(quizDict, 'guide', rawStyleAnswer)
      : null
    const exerciseConfig = buildExerciseConfig(answers, path)

    const tokenSignInHref = claimToken
      ? `${APP_SIGNIN}?quiz=${encodeURIComponent(claimToken)}`
      : APP_SIGNIN
    const planNext = appNextForPlan(planLink)
    const signInHref = `${tokenSignInHref}${tokenSignInHref.includes('?') ? '&' : '?'}lang=${encodeURIComponent(locale)}${
      planNext ? `&next=${encodeURIComponent(planNext)}` : ''
    }`
    // Which door the app opens on. Someone finishing the quiz is new unless
    // the app sent them here (Product Owner, 30 Dec 2026).
    const createHref = `${signInHref}&${APP_MODE_PARAM}=${APP_MODE_CREATE}`
    const loginHref = `${signInHref}&${APP_MODE_PARAM}=${APP_MODE_LOGIN}`
    const [bodyBefore, bodyAfter] = (() => {
      const body = quizDict.ui.savePatternBody
      const at = body.indexOf(quizDict.ui.savePatternBodyLink)
      return at < 0 ? [body, null] : [body.slice(0, at), body.slice(at + quizDict.ui.savePatternBodyLink.length)]
    })()

    const englishPrimaryCta = fromApp
      ? 'Connect this to your account'
      : solo
        ? 'Save my reflection'
        : quizDict.ui.savePatternCta
    const primaryCtaLabel =
      locale === 'en'
        ? englishPrimaryCta
        : fromApp
          ? consentCopy.connectAccountCta
          : quizDict.ui.savePatternCta

    const headlineText = solo
      ? primaryProfile.soloHeadline
      : primaryProfile.pathHeadline

    const mirrorSummaryText =
      locale === 'en'
        ? mirror.summary
        : solo
          ? primaryProfile.soloBody
          : primaryProfile.pathBody

    const localizedStrengthOption = solo
      ? (answers.soloStrength ?? [])[0]
      : (answers.strength ?? [])[0]
    const strengthTitleText =
      locale === 'en'
        ? mirror.strengthTitle
        : localizedStrengthOption
          ? translateQuizOption(
              quizDict,
              solo ? 'soloStrength' : 'strength',
              localizedStrengthOption,
            )
          : mirror.strengthTitle

    return (
      <Shell
        progress={1}
        wide
        locale={locale}
        progressLabel={consentCopy.progressLabel}
        footerSafetyPrompt={consentCopy.footerSafetyPrompt}
        footerSafetyLink={consentCopy.footerSafetyLink}
        eyebrow={quizDict.ui.eyebrow}
        onBeforeLanguageSwitch={saveDraftBeforeSwitch}
      >
        {/*
          * Create an account or log in, at the top of the result (Product
          * Owner, 30 Dec 2026): the same doors as the bottom of the page,
          * carrying the same pattern and plan, without a long scroll to find
          * them. Create comes first, because someone finishing the quiz is
          * new unless the app sent them here.
          *
          * The audit of 30 Dec 2026 found the honest Tier 1 language
          * disclosure only below, at the bottom CTA: someone who clicked
          * here instead never saw it. It renders above these doors too, not
          * only beside the bottom pair.
          */}
        {!fromApp && (
          <div className="mb-3">
            <Tier1Disclosure locale={locale} pseudo={pseudo} compact />
          </div>
        )}
        <div
          role="group"
          aria-label={primaryCtaLabel}
          data-testid="result-account-top"
          className="-mt-1 mb-6 flex flex-wrap items-center justify-end gap-2"
        >
          {!fromApp && (
            <a
              href={createHref}
              onClick={() => signInCtaClicked('result')}
              className="inline-flex min-h-[44px] items-center rounded-koos bg-accent px-4 text-sm font-semibold text-on-accent no-underline transition hover:bg-accent-hover"
            >
              {quizDict.ui.savePatternBodyLink}
            </a>
          )}
          <a
            href={loginHref}
            onClick={() => signInCtaClicked('result')}
            className="inline-flex min-h-[44px] items-center rounded-koos border border-control-line bg-surface px-4 text-sm font-semibold text-ink no-underline transition hover:border-accent"
          >
            {uiDict.nav.logIn}
          </a>
        </div>

        {/* 1. Pattern Mirror (understand first) */}
        <p className="text-sm font-semibold uppercase tracking-eyebrow text-accent">
          {quizDict.ui.mirrorEyebrow}
        </p>
        <h1
          ref={heading}
          tabIndex={-1}
          className="mt-3 font-serif text-3xl leading-tight focus-visible:[outline:none] sm:text-4xl"
        >
          {headlineText}
        </h1>

        <div className="mt-5 rounded-koos border border-line-strong bg-raised p-5">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
            {solo
              ? quizDict.ui.mirrorHeadlineSolo
              : quizDict.ui.mirrorHeadlinePartnered}
          </p>
          <p className="mt-2 text-base leading-relaxed text-ink">
            {mirrorSummaryText}
          </p>
          {mirror.coOccurringNote && (
            <p className="mt-2.5 text-xs leading-relaxed text-muted">
              {locale === 'en' ? mirror.coOccurringNote : quizDict.ui.coOccurringNote}
            </p>
          )}
          {mirror.refinementNote && (
            <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-ink">
              {locale === 'en'
                ? mirror.refinementNote
                : `${quizDict.ui.refineApplied}: ${quizDict.ui.refinementLabels[refinement]}`}
            </p>
          )}
          <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
            {locale === 'en' ? mirror.confidenceNote : quizDict.ui.confidenceNote}
          </p>
        </div>

        {/* Primary pattern + secondary tendency */}
        <div className="mt-5 grid gap-4 rounded-koos border border-line bg-raised p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
              {quizDict.ui.primaryPatternLabel}
            </p>
            <p className="mt-1.5 font-serif text-lg font-medium leading-snug text-ink">
              {primaryProfile.label}
            </p>
          </div>
          <div className="border-t border-line pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
              {quizDict.ui.secondaryTendencyLabel}
            </p>
            <p className="mt-1.5 font-serif text-lg font-medium leading-snug text-ink">
              {secondaryProfile.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              {secondaryProfile.secondarySummary}
            </p>
          </div>
        </div>

        {/* 4. Safety-Aware Routing & Unstored Client-Side Safety Check.
             Deliberately ABOVE the tabs and outside both panes: resources are
             never one tap away from being missed. */}
        <QuizSafetyPanel
          track={mirror.track}
          distress={distress}
          safetyChoice={safetyChoice}
          tier={safetyTier}
          onSelectSafety={(choice) => {
            setSafetyChoice(choice)
            if (choice !== 'safe') setFocusBoundaries(false)
          }}
          onFocusBoundaries={() => {
            setFocusBoundaries(true)
            setSafetyChoice('safe')
          }}
        />

        {tabbed && (
          <div
            role="tablist"
            aria-label={quizDict.ui.resultLensLabel}
            className="mt-6 grid grid-cols-2 gap-1 rounded-koos-lg border border-control-line bg-surface p-1"
          >
            <button
              type="button"
              role="tab"
              id="result-tab-pattern"
              aria-selected={resultTab === 'pattern'}
              aria-controls="result-pane-pattern"
              onClick={() => setResultTab('pattern')}
              className={`min-h-[52px] rounded-koos text-sm font-bold transition-colors ${
                resultTab === 'pattern'
                  ? 'bg-accent text-on-accent'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {quizDict.ui.resultTabPattern}
            </button>
            <button
              type="button"
              role="tab"
              id="result-tab-helps"
              aria-selected={resultTab === 'helps'}
              aria-controls="result-pane-helps"
              onClick={showHelps}
              className={`min-h-[52px] rounded-koos text-sm font-bold transition-colors ${
                resultTab === 'helps'
                  ? 'bg-accent text-on-accent'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {quizDict.ui.resultTabHelps}
              {/* The dot repeats what the accessible name already says, so it
                  is decoration and is hidden from assistive technology. */}
              {!helpsSeen && resultTab !== 'helps' && (
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block h-[7px] w-[7px] rounded-full bg-accent align-middle"
                />
              )}
            </button>
          </div>
        )}

        <div
          id="result-pane-pattern"
          role={tabbed ? 'tabpanel' : undefined}
          aria-labelledby={tabbed ? 'result-tab-pattern' : undefined}
          hidden={tabbed && resultTab !== 'pattern'}
        >
        {/* 2. Why this shaped your reflection + 1-click accuracy & refinement check */}
        <div className="mt-5 rounded-koos border border-line bg-raised p-5">
          <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-ink">
            {quizDict.ui.whyYouGotThisHeading}
          </h2>
          {locale === 'en' ? (
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
              {reasons.map((reason) => (
                <li key={reason} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-accent">
                    &middot;
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
              {Object.entries(answers)
                .filter((entry): entry is [string, string[]] =>
                  Array.isArray(entry[1]) && entry[1].length > 0,
                )
                .slice(0, 4)
                .map(([qid, vals]) => {
                  const qCopy = quizDict.questions[qid]
                  const translatedVals = vals
                    .map((v) => translateQuizOption(quizDict, qid, v))
                    .join(' · ')
                  return (
                    <li key={qid} className="flex gap-2.5">
                      <span aria-hidden="true" className="text-accent">
                        &middot;
                      </span>
                      <span>
                        <strong className="font-medium text-ink">
                          {qCopy?.text ?? qid}:
                        </strong>{' '}
                        {translatedVals}
                      </span>
                    </li>
                  )
                })}
            </ul>
          )}

          <div className="mt-4 border-t border-line pt-4">
            {feedback ? (
              <div className="space-y-3">
                <p className="text-sm text-ink" role="status">
                  {quizDict.ui.accuracyThanks}
                </p>
                {feedback !== 'yes' && (
                  <div>
                    <p className="text-xs font-medium text-muted">
                      {quizDict.ui.refinePrompt}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {REFINEMENT_ANGLES.filter((a) => a.id !== 'default').map((angle) => {
                        const active = refinement === angle.id
                        return (
                          <button
                            key={angle.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setRefinement(active ? 'default' : angle.id)
                            }
                            className={[
                              'min-h-[40px] rounded-koos border px-3 py-1.5 text-left text-xs font-medium transition-colors',
                              active
                                ? 'border-accent bg-accent-soft text-ink'
                                : 'border-control-line bg-surface text-ink hover:border-accent hover:text-accent',
                            ].join(' ')}
                          >
                            {quizDict.ui.refinementLabels[angle.id] ?? angle.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-medium text-ink">
                  {quizDict.ui.accuracyHeading}
                </p>
                <div className="flex flex-wrap gap-2">
                  {feedbackOptions.map((opt) => (
                    <button
                      key={opt.rating}
                      type="button"
                      onClick={() => submitFeedback(opt.rating)}
                      className="min-h-[44px] rounded-koos border border-control-line bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 3. Personal strength reflection */}
        <div className="mt-5 rounded-koos border border-line bg-raised p-5">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
            {quizDict.ui.strengthEyebrow}
          </p>
          <p className="mt-1.5 font-serif text-xl leading-snug text-ink">
            {strengthTitleText}
          </p>
          {locale === 'en' && (
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {mirror.strengthBody}
            </p>
          )}
        </div>

        {tabbed && (
            <button
              type="button"
              onClick={showHelps}
              className="mt-6 min-h-[52px] w-full rounded-koos border border-accent text-sm font-bold text-accent-hover hover:bg-accent-soft"
            >
              {quizDict.ui.resultHandoverCta}
            </button>
          )}
        </div>

        <div
          id="result-pane-helps"
          role={tabbed ? 'tabpanel' : undefined}
          aria-labelledby={tabbed ? 'result-tab-helps' : undefined}
          hidden={tabbed && resultTab !== 'helps'}
        >
        {/* 5. Four practical blocks, Guided Exercise, and Starting Point (suppressed in safety-first mode) */}
        {safetyTier !== 'safety_first' && (
          <>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <ResultBlock title={quizDict.ui.whatThisLooksLike}>
                {primaryProfile.looksLike}
              </ResultBlock>
              <ResultBlock title={quizDict.ui.commonTriggers}>
                {primaryProfile.triggers}
              </ResultBlock>
              <ResultBlock title={quizDict.ui.conversationImpact}>
                {primaryProfile.conversationImpact}
              </ResultBlock>
              <ResultBlock title={quizDict.ui.weeklyAdjustment}>
                {primaryProfile.weeklyAdjustment}
              </ResultBlock>
            </div>

            {safetyTier === 'standard' && (
              <QuizReflectionExercise
                track={mirror.track}
                config={exerciseConfig}
                initialStyle={initialStyle}
                styleLabelFromQuiz={styleLabelFromQuiz}
                focusBoundaries={focusBoundaries}
              />
            )}

            {/* Highlighted starting point */}
            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
                {quizDict.ui.nextStepEyebrow}
              </p>
              <div
                className={[
                  'mt-2 rounded-koos border-2 border-accent bg-accent-soft p-5 sm:p-6',
                  'transition-all duration-500 ease-out motion-reduce:transition-none',
                  revealed ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
                ].join(' ')}
              >
                <p className="text-sm font-semibold uppercase tracking-eyebrow text-accent">
                  {locale === 'en' ? 'Your starting point' : quizDict.ui.nextStepEyebrow}
                </p>
                <p className="mt-1.5 font-serif text-3xl leading-tight text-ink">
                  {p.name}
                </p>
              <p className="mt-3 text-base text-ink">{primaryProfile.pathDoes}</p>

              <ul className="mt-4 space-y-2.5">
                {primaryProfile.pathGives.map((line) => (
                  <li key={line} className="flex gap-2.5 text-base text-ink">
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="mt-1 h-4 w-4 shrink-0"
                      fill="none"
                    >
                      <circle
                        cx="8"
                        cy="8"
                        r="7.25"
                        stroke="var(--koos-accent)"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M4.8 8.3l2.2 2.2 4.2-4.6"
                        stroke="var(--koos-accent)"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              </div>
            </div>
          </>
        )}

        {/* 6. Optional, dismissible account handoff placed AFTER value */}
        {safetyTier === 'safety_first' ? (
          <div className="mt-6 text-center">
            <a
              href={createHref}
              onClick={() => signInCtaClicked('result')}
              className="text-xs font-medium text-muted underline underline-offset-4 hover:text-accent"
            >
              {consentCopy.safetyLaterLink}
            </a>
          </div>
        ) : handoffDismissed ? (
          <div className="mt-7 rounded-koos border border-line bg-raised p-4 text-center">
            <p className="text-sm text-muted">{consentCopy.dismissedNote}</p>
            <button
              type="button"
              onClick={() => setHandoffDismissed(false)}
              className="mt-2 min-h-[40px] text-sm font-semibold text-accent underline underline-offset-4"
            >
              {consentCopy.showSaveOptions}
            </button>
          </div>
        ) : (
          <div className="mt-7 rounded-koos border border-line bg-raised p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
              {quizDict.ui.savePatternEyebrow}
            </p>
            <h2 className="mt-1.5 font-serif text-xl leading-snug text-ink">
              {quizDict.ui.savePatternHeadline}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {fromApp ? (
                quizDict.ui.savePatternReassurance
              ) : bodyAfter === null ? (
                bodyBefore
              ) : (
                <>
                  {bodyBefore}
                  <a
                    href={createHref}
                    onClick={() => signInCtaClicked('result')}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {quizDict.ui.savePatternBodyLink}
                  </a>
                  {bodyAfter}
                </>
              )}
            </p>

            {/* Tier 1 honest disclosure on non-English locales before sign-up */}
            <div className="mt-4">
              <Tier1Disclosure locale={locale} pseudo={pseudo} compact />
            </div>

            <a
              href={fromApp ? loginHref : createHref}
              onClick={() => signInCtaClicked('result')}
              className={ctaClass('primary', 'mt-5 w-full')}
            >
              <span>{primaryCtaLabel}</span>
              <ButtonArrow />
            </a>

            <div className="mt-4 flex flex-col items-center justify-between gap-2 sm:flex-row">
              {!fromApp ? (
                <p className="text-sm text-muted">
                  {locale === 'en' ? APP_LOGIN_PROMPT : uiDict.nav.logIn}{' '}
                  <a
                    href={loginHref}
                    onClick={() => signInCtaClicked('result')}
                    className="font-semibold text-accent underline underline-offset-4"
                  >
                    {locale === 'en' ? APP_LOGIN_CTA : uiDict.nav.logIn}
                  </a>
                </p>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={() => setHandoffDismissed(true)}
                className="min-h-[40px] text-sm font-medium text-muted underline underline-offset-4 hover:text-ink"
              >
                {consentCopy.notRightNow}
              </button>
            </div>
          </div>
        )}

        <p className="mt-5 text-sm text-muted">
          {quizDict.ui.savePatternReassurance}
        </p>
        </div>
      </Shell>
    )
  }

  /* ------------------------------- questions ----------------------------- */

  const selected = answers[question.id] ?? []
  const limit = question.maxSelections ?? question.options.length
  /*
   * Scenario copy lives in the pattern bundles, keyed by option id, and the
   * context questions live in the quiz dictionary, keyed by question id. Both
   * have all six locales. Looking a scenario up in the quiz dictionary returns
   * undefined and falls back to the canonical English, which is what this
   * screen did until 22 Dec 2026: the twelve scenarios rendered in English in
   * every locale, silently, because a fallback is not an error.
   *
   * The VALUE stored is always the canonical English label, here as everywhere
   * else, because the scoring and every stored row key on it. Only what is
   * drawn changes.
   */
  const localizedScenario = LOCALIZED_SCENARIOS[question.id]

  /*
   * The solo rewording wins over the translation, and that ordering is a bug
   * fix rather than a preference.
   *
   * `questionsFor` has already swapped in `soloLabel` where a label assumed a
   * partner. The localized bundle carries the ordinary label, so taking the
   * translation unconditionally put the "we" straight back on the screen of
   * the one person the rewording exists for. The e2e solo walk caught it.
   *
   * The cost, stated plainly: a solo visitor reading in Spanish, Portuguese,
   * Estonian, Italian or Yoruba sees that ONE option in English. A wrong
   * sentence about a partner they do not have is worse than an untranslated
   * one, so this is the right way round, but it is a gap and it needs a
   * native speaker, not a guess, to close.
   */
  const scenarioLabel = (i: number, canonicalOption: string) => {
    const base = localizedScenario?.options[i]
    if (!base) return translateQuizOption(quizDict, question.id, canonicalOption)
    const instrumentLabel = SCENARIO_BASE_LABELS[question.id]?.[i]
    const isSoloRewording =
      instrumentLabel !== undefined && canonicalOption !== instrumentLabel
    return isSoloRewording ? canonicalOption : base.label
  }
  const qCopy = quizDict.questions[question.id]
  /*
   * The solo rewording wins over the translation for the heading too, for the
   * same reason it does for the labels below, and this is the half that the
   * e2e solo walk actually caught: `state`, `timing` and `goal` have a solo
   * variant and ALSO have an entry in the quiz dictionary, so looking the
   * dictionary up first put the present-tense partnered heading back on the
   * screen of someone who had just said they are not with anyone. The
   * scenarios had the same problem one layer down, where the localized bundle
   * carries the ordinary prompt and not `soloPrompt`.
   *
   * A variant is detected by comparing against the instrument rather than by
   * asking whether this is the solo path, so nothing here has to be kept in
   * step with which questions have variants.
   */
  const baseQuestion = QUESTIONS.find((q) => q.id === question.id)
  const isReworded =
    baseQuestion !== undefined && question.text !== baseQuestion.text

  const displayQuestionText = isReworded
    ? question.text
    : (localizedScenario?.prompt ?? qCopy?.text ?? question.text)
  const displayQuestionHelp = isReworded
    ? (question.help ?? localizedScenario?.situation)
    : (localizedScenario?.situation ?? qCopy?.help ?? question.help)

  return (
    <Shell
      progress={index / total}
      locale={locale}
      progressLabel={consentCopy.progressLabel}
      footerSafetyPrompt={consentCopy.footerSafetyPrompt}
      footerSafetyLink={consentCopy.footerSafetyLink}
      eyebrow={quizDict.ui.eyebrow}
      onBeforeLanguageSwitch={saveDraftBeforeSwitch}
    >
      <div className="flex items-center justify-between text-sm text-muted">
        <span className="tabular-nums">
          {formatTemplate(quizDict.ui.stepCounter, {
            current: index + 1,
            total,
          })}
        </span>
        {index > 0 && (
          <button
            type="button"
            onClick={() => setStep(index - 1)}
            className="min-h-[40px] font-semibold text-accent underline underline-offset-4"
          >
            {quizDict.ui.backLabel}
          </button>
        )}
      </div>

      <h1
        ref={heading}
        tabIndex={-1}
        id={`q-${question.id}`}
        className="mt-5 font-serif text-2xl leading-tight focus-visible:[outline:none] sm:text-3xl"
      >
        {displayQuestionText}
      </h1>
      {displayQuestionHelp && (
        <p className="mt-3 text-base text-muted">{displayQuestionHelp}</p>
      )}
      {question.multiple && (
        <p
          aria-live="polite"
          className="mt-2 text-xs font-medium text-muted tabular-nums"
        >
          {formatTemplate(quizDict.ui.multiCounter, {
            count: selected.length,
            max: limit,
          })}{' '}
          &middot; {consentCopy.multiOneEnough}
        </p>
      )}

      <div
        role="group"
        aria-labelledby={`q-${question.id}`}
        className="mt-6 space-y-3"
      >
        {question.options.map((canonicalOption, i) => (
          <OptionRow
            key={canonicalOption}
            id={`${question.id}-${i}`}
            name={question.id}
            label={scenarioLabel(i, canonicalOption)}
            multiple={Boolean(question.multiple)}
            checked={selected.includes(canonicalOption)}
            disabled={
              Boolean(question.multiple) &&
              !selected.includes(canonicalOption) &&
              selected.length >= limit
            }
            onToggle={() => choose(`${question.id}-${i}`, canonicalOption)}
          />
        ))}
      </div>

      {question.multiple && (
        <button
          type="button"
          disabled={selected.length === 0 || busy}
          onClick={() => advance(answers, index)}
          className={ctaClass(
            'primary',
            'mt-7 w-full disabled:pointer-events-none disabled:opacity-45',
          )}
        >
          <span>
            {index + 1 >= total
              ? consentCopy.seeResultCta
              : quizDict.ui.continueLabel}
          </span>
          <ButtonArrow />
        </button>
      )}
    </Shell>
  )
}

function ResultBlock({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-koos border border-line bg-raised p-4">
      <h2 className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink">{children}</p>
    </div>
  )
}

/** The card, the progress bar, language switcher, and the gutter. */
function Shell({
  progress,
  wide = false,
  locale,
  progressLabel,
  footerSafetyPrompt,
  footerSafetyLink,
  eyebrow,
  onBeforeLanguageSwitch,
  children,
}: {
  progress: number
  wide?: boolean
  locale: Locale
  progressLabel: string
  footerSafetyPrompt: string
  footerSafetyLink: string
  eyebrow: string
  onBeforeLanguageSwitch: () => void
  children: React.ReactNode
}) {
  return (
    <div
      className={[
        'relative mx-auto w-full px-4 py-8 sm:py-12',
        wide ? 'max-w-2xl' : 'max-w-xl',
      ].join(' ')}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-10 -z-10 mx-auto h-[26rem] max-w-2xl opacity-70 motion-reduce:hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 30%, var(--koos-accent-soft), transparent 58%),' +
            'radial-gradient(circle at 72% 38%, rgb(160 84 104 / 0.14), transparent 55%)',
        }}
      />

      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
          {eyebrow}
        </span>
        <LanguageSelector
          variant="quiz"
          onBeforeSwitch={onBeforeLanguageSwitch}
        />
      </div>

      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-label={progressLabel}
      >
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-300"
          style={{ width: `${Math.max(progress * 100, 2)}%` }}
        />
      </div>
      <div className="mt-6 rounded-koos-lg border border-line bg-surface p-6 shadow-koos-card sm:p-8">
        {children}
      </div>
      <div className="mt-4 flex flex-col items-center gap-3 text-center">
        <QuietSound />
        <p className="text-xs text-muted">
          {footerSafetyPrompt}{' '}
          <Link
            href={localePath(locale, SAFETY_HREF)}
            onClick={() => safetyResourcesOpened('footer')}
            className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {footerSafetyLink}
          </Link>
        </p>
      </div>
    </div>
  )
}
