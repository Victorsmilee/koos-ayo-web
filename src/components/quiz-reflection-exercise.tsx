'use client'

import { useRef, useState } from 'react'
import { useLocale } from '@/components/locale-provider'
import { reflectionCompleted, reflectionStarted } from '@/lib/events'
import { formatTemplate, getQuizDictionary } from '@/lib/locales/quiz'
import type {
  CoachingStyleId,
  ExerciseConfig,
  ReflectionTrack,
} from '@/lib/quiz-engine'

const STYLES: readonly CoachingStyleId[] = [
  'questions',
  'steps',
  'conversation',
  'practical',
]

/**
 * Guided client-side first reflection exercise rendered BEFORE account creation.
 *
 * PRIVACY GUARANTEE
 * Every note, tap, step, and draft message stays strictly in React state in
 * this browser tab. Nothing typed here is ever stored, logged, or transmitted.
 */
export default function QuizReflectionExercise({
  track,
  config,
  initialStyle,
  styleLabelFromQuiz,
  focusBoundaries,
}: {
  track: ReflectionTrack
  config: ExerciseConfig
  initialStyle: CoachingStyleId
  styleLabelFromQuiz: string | null
  focusBoundaries: boolean
}) {
  const { locale, pseudo } = useLocale()
  const quizDict = getQuizDictionary(locale, pseudo)
  const ex = quizDict.ui.exercise

  const [style, setStyle] = useState<CoachingStyleId>(initialStyle)
  const startedRef = useRef(false)
  const completedRef = useRef(false)

  // Style 1: Short questions state
  const [questionNotes, setQuestionNotes] = useState<Record<string, string>>({})
  const [questionsDone, setQuestionsDone] = useState(false)

  // Style 2: Clear steps state
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({})

  // Style 3: Guided back-and-forth state
  const [turnIndex, setTurnIndex] = useState(0)
  const [turnReplies, setTurnReplies] = useState<[string, string, string]>(['', '', ''])
  const [draftReply, setDraftReply] = useState('')

  // Style 4: Practical suggestions state
  const [pickedPracticalId, setPickedPracticalId] = useState<string | null>(null)

  // Optional calm contextual checks
  const [showMessageTool, setShowMessageTool] = useState(false)
  const [draftMessage, setDraftMessage] = useState('')
  const [desiredFeeling, setDesiredFeeling] = useState('')
  const [checkedSignals, setCheckedSignals] = useState<Record<string, boolean>>({})

  function markStarted(activeStyle: CoachingStyleId) {
    if (startedRef.current) return
    startedRef.current = true
    reflectionStarted(track, activeStyle)
  }

  function markCompleted(activeStyle: CoachingStyleId) {
    if (completedRef.current) return
    completedRef.current = true
    reflectionCompleted(track, activeStyle)
  }

  function switchStyle(next: CoachingStyleId) {
    setStyle(next)
    markStarted(next)
  }

  const completedStepsCount = config.steps.filter((s) => checkedSteps[s.id]).length
  const allStepsDone = completedStepsCount === config.steps.length
  const anyQuestionFilled = Object.values(questionNotes).some((v) => v.trim().length > 0)

  function toggleStep(id: string) {
    markStarted('steps')
    const next = { ...checkedSteps, [id]: !checkedSteps[id] }
    setCheckedSteps(next)
    if (config.steps.every((s) => next[s.id])) {
      markCompleted('steps')
    }
  }

  function submitConversationTurn(value: string) {
    const cleaned = value.trim()
    if (!cleaned) return
    markStarted('conversation')
    const nextReplies: [string, string, string] = [...turnReplies] as [string, string, string]
    nextReplies[turnIndex] = cleaned
    setTurnReplies(nextReplies)
    setDraftReply('')
    const nextTurn = turnIndex + 1
    setTurnIndex(nextTurn)
    if (nextTurn >= 3) {
      markCompleted('conversation')
    }
  }

  function resetConversation() {
    setTurnIndex(0)
    setTurnReplies(['', '', ''])
    setDraftReply('')
  }

  const activeStyleMeta = ex.styles[style]
  const headingText = focusBoundaries
    ? ex.boundariesTitle
    : locale === 'en'
      ? config.title
      : track === 'solo'
        ? ex.soloTitle
        : ex.partneredTitle

  const subtitleText = focusBoundaries
    ? ex.boundariesSubtitle
    : locale === 'en'
      ? config.subtitle
      : track === 'solo'
        ? ex.soloSubtitle
        : ex.partneredSubtitle

  return (
    <section
      aria-labelledby="guided-reflection-heading"
      className="mt-7 rounded-koos border border-line-strong bg-surface p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
          {ex.eyebrow}
        </p>
        <p className="text-xs text-muted">{ex.privacyBadge}</p>
      </div>

      <h2
        id="guided-reflection-heading"
        className="mt-2 font-serif text-2xl leading-tight text-ink sm:text-3xl"
      >
        {headingText}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{subtitleText}</p>

      {styleLabelFromQuiz && (
        <p className="mt-2 text-xs text-muted">
          {ex.matchedPrefix}{' '}
          <span className="font-medium text-ink">{styleLabelFromQuiz}</span>.{' '}
          {ex.matchedSuffix}
        </p>
      )}

      {/* Segmented coaching-style switcher */}
      <div
        role="tablist"
        aria-label={ex.formatAriaLabel}
        className="mt-4 grid grid-cols-2 gap-1.5 rounded-koos border border-line bg-bg p-1 sm:grid-cols-4"
      >
        {STYLES.map((id) => {
          const active = style === id
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchStyle(id)}
              className={[
                'min-h-[44px] rounded-[10px] px-2.5 py-1.5 text-center text-xs font-semibold leading-tight transition-colors',
                active
                  ? 'bg-accent text-on-accent'
                  : 'text-muted hover:bg-surface hover:text-ink',
              ].join(' ')}
            >
              {ex.styles[id].shortLabel}
            </button>
          )
        })}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        {activeStyleMeta.description}
      </p>

      {/* -------------------- STYLE 1: SHORT QUESTIONS -------------------- */}
      {style === 'questions' && (
        <div className="mt-4 space-y-4">
          {config.questions.map((q) => {
            const val = questionNotes[q.id] ?? ''
            return (
              <div
                key={q.id}
                className="rounded-koos border border-line bg-raised p-4"
              >
                <p className="text-sm font-medium text-ink">{q.prompt}</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {q.starters.map((starter) => {
                    const selected = val === starter
                    return (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => {
                          markStarted('questions')
                          setQuestionsDone(false)
                          setQuestionNotes((prev) => ({ ...prev, [q.id]: starter }))
                        }}
                        className={[
                          'min-h-[40px] rounded-koos border px-3 py-1.5 text-left text-xs leading-snug transition-colors',
                          selected
                            ? 'border-accent bg-accent-soft font-medium text-ink'
                            : 'border-line bg-surface text-muted hover:border-control-line hover:text-ink',
                        ].join(' ')}
                      >
                        {starter}
                      </button>
                    )
                  })}
                </div>
                <label className="sr-only" htmlFor={`note-${q.id}`}>
                  {q.prompt}
                </label>
                <input
                  id={`note-${q.id}`}
                  type="text"
                  value={val}
                  onChange={(e) => {
                    markStarted('questions')
                    setQuestionsDone(false)
                    setQuestionNotes((prev) => ({ ...prev, [q.id]: e.target.value }))
                  }}
                  placeholder={q.placeholder}
                  className="mt-2.5 min-h-[44px] w-full rounded-koos border border-control-line bg-surface px-3.5 text-sm text-ink placeholder:text-muted"
                />
              </div>
            )
          })}

          {questionsDone ? (
            <div
              role="status"
              className="rounded-koos border border-accent bg-accent-soft p-4 text-sm text-ink"
            >
              <p className="font-semibold text-ink">{ex.privateSummaryHeading}</p>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-ink">
                {config.questions.map((q) =>
                  questionNotes[q.id]?.trim() ? (
                    <li key={q.id} className="flex gap-2">
                      <span aria-hidden="true" className="text-accent">
                        &middot;
                      </span>
                      <span>{questionNotes[q.id].trim()}</span>
                    </li>
                  ) : null,
                )}
              </ul>
              <button
                type="button"
                onClick={() => {
                  setQuestionNotes({})
                  setQuestionsDone(false)
                }}
                className="mt-3 text-xs font-semibold text-accent underline underline-offset-4"
              >
                {ex.clearNotesCta}
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={!anyQuestionFilled}
              onClick={() => {
                setQuestionsDone(true)
                markCompleted('questions')
              }}
              className="min-h-[44px] w-full rounded-koos bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
            >
              {ex.combineAnswersCta}
            </button>
          )}
        </div>
      )}

      {/* -------------------- STYLE 2: CLEAR STEPS -------------------- */}
      {style === 'steps' && (
        <div className="mt-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs text-muted">
            <span>{ex.stepsHint}</span>
            <span className="shrink-0 font-medium text-ink tabular-nums">
              {formatTemplate(ex.stepsProgress, {
                done: completedStepsCount,
                total: config.steps.length,
              })}
            </span>
          </div>
          {config.steps.map((s, idx) => {
            const done = Boolean(checkedSteps[s.id])
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={done}
                onClick={() => toggleStep(s.id)}
                className={[
                  'flex min-h-[56px] w-full items-start gap-3 rounded-koos border p-4 text-left transition-colors',
                  done
                    ? 'border-accent bg-accent-soft'
                    : 'border-line bg-raised hover:border-line-strong',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className={[
                    'mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border-2 text-xs font-semibold',
                    done
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-control-line bg-surface text-muted',
                  ].join(' ')}
                >
                  {done ? '✓' : idx + 1}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {s.title}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted">
                    {s.detail}
                  </span>
                </span>
              </button>
            )
          })}
          {allStepsDone && (
            <p
              role="status"
              className="rounded-koos border border-accent bg-accent-soft p-4 text-sm text-ink"
            >
              {ex.stepsDoneNote}
            </p>
          )}
        </div>
      )}

      {/* -------------------- STYLE 3: GUIDED CONVERSATION -------------------- */}
      {style === 'conversation' && (
        <div className="mt-4 space-y-3">
          {turnReplies.map((reply, idx) => {
            if (!reply) return null
            const promptText =
              idx === 0
                ? config.conversation.openingPrompt
                : idx === 1
                  ? config.conversation.secondPrompt
                  : config.conversation.thirdPrompt
            return (
              <div key={idx} className="space-y-2">
                <div className="rounded-koos border border-line bg-bg px-4 py-3 text-xs leading-relaxed text-muted">
                  {promptText}
                </div>
                <div className="ml-6 rounded-koos border border-accent bg-accent-soft px-4 py-3 text-sm text-ink">
                  {reply}
                </div>
              </div>
            )
          })}

          {turnIndex < 3 ? (
            <div className="rounded-koos border border-line bg-raised p-4">
              <p className="text-xs font-medium text-muted tabular-nums">
                {formatTemplate(ex.conversationStep, { current: turnIndex + 1 })}
              </p>
              <p className="mt-1.5 text-sm font-medium text-ink">
                {turnIndex === 0
                  ? config.conversation.openingPrompt
                  : turnIndex === 1
                    ? config.conversation.secondPrompt
                    : config.conversation.thirdPrompt}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {(turnIndex === 0
                  ? config.conversation.openingQuickReplies
                  : turnIndex === 1
                    ? config.conversation.secondQuickReplies
                    : config.conversation.thirdQuickReplies
                ).map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => submitConversationTurn(quick)}
                    className="min-h-[40px] rounded-koos border border-line bg-surface px-3 py-1.5 text-left text-xs text-ink transition-colors hover:border-accent hover:bg-accent-soft"
                  >
                    {quick}
                  </button>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="guided-turn-input">
                  {ex.conversationPlaceholder}
                </label>
                <input
                  id="guided-turn-input"
                  type="text"
                  value={draftReply}
                  onChange={(e) => setDraftReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      submitConversationTurn(draftReply)
                    }
                  }}
                  placeholder={ex.conversationPlaceholder}
                  className="min-h-[44px] flex-1 rounded-koos border border-control-line bg-surface px-3.5 text-sm text-ink placeholder:text-muted"
                />
                <button
                  type="button"
                  disabled={!draftReply.trim()}
                  onClick={() => submitConversationTurn(draftReply)}
                  className="min-h-[44px] whitespace-nowrap rounded-koos bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {ex.conversationContinue}
                </button>
              </div>
            </div>
          ) : (
            <div
              role="status"
              className="rounded-koos border border-accent bg-accent-soft p-4 text-sm leading-relaxed text-ink"
            >
              <p className="font-semibold text-ink">{ex.conversationSummaryHeading}</p>
              <p className="mt-1.5">
                <span className="font-medium">{turnReplies[0]}</span> &middot;{' '}
                <span className="font-medium">{turnReplies[1]}</span> &middot;{' '}
                <span className="font-medium">&ldquo;{turnReplies[2]}&rdquo;</span>
              </p>
              <button
                type="button"
                onClick={resetConversation}
                className="mt-3 text-xs font-semibold text-accent underline underline-offset-4"
              >
                {ex.conversationTryAnother}
              </button>
            </div>
          )}
        </div>
      )}

      {/* -------------------- STYLE 4: PRACTICAL SUGGESTIONS -------------------- */}
      {style === 'practical' && (
        <div className="mt-4 space-y-3">
          {config.practical.map((item) => {
            const chosen = pickedPracticalId === item.id
            return (
              <div
                key={item.id}
                className={[
                  'rounded-koos border p-4 transition-colors',
                  chosen
                    ? 'border-accent bg-accent-soft'
                    : 'border-line bg-raised',
                ].join(' ')}
              >
                <p className="text-sm font-semibold text-ink">{item.title}</p>
                <p className="mt-1.5 font-serif text-base text-ink">{item.example}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {ex.practicalWhyPrefix} {item.why}
                </p>
                <button
                  type="button"
                  aria-pressed={chosen}
                  onClick={() => {
                    markStarted('practical')
                    setPickedPracticalId(item.id)
                    markCompleted('practical')
                  }}
                  className={[
                    'mt-3 min-h-[40px] rounded-koos border px-3.5 text-xs font-semibold transition-colors',
                    chosen
                      ? 'border-accent bg-accent text-on-accent'
                      : 'border-control-line bg-surface text-ink hover:border-accent hover:text-accent',
                  ].join(' ')}
                >
                  {chosen ? ex.practicalChosen : ex.practicalPick}
                </button>
              </div>
            )
          })}
          {pickedPracticalId && (
            <p role="status" className="text-xs leading-relaxed text-muted">
              {ex.practicalNote}
            </p>
          )}
        </div>
      )}

      {/* Optional contextual Message Perspective Check (partnered, safe mode only) */}
      {config.showMessageCheck && !focusBoundaries && (
        <div className="mt-5 border-t border-line pt-4">
          <button
            type="button"
            aria-expanded={showMessageTool}
            onClick={() => {
              markStarted(style)
              setShowMessageTool((v) => !v)
            }}
            className="text-left text-sm font-semibold text-accent underline underline-offset-4"
          >
            {showMessageTool ? ex.messageCheckHide : ex.messageCheckOpen}
          </button>
          {showMessageTool && (
            <div className="mt-3 space-y-3 rounded-koos border border-line bg-raised p-4">
              <p className="text-xs leading-relaxed text-muted">
                {ex.messageCheckPrivacy}
              </p>
              <div>
                <label
                  htmlFor="local-draft-message"
                  className="block text-xs font-semibold text-ink"
                >
                  {ex.messageDraftLabel}
                </label>
                <textarea
                  id="local-draft-message"
                  rows={2}
                  value={draftMessage}
                  onChange={(e) => setDraftMessage(e.target.value)}
                  placeholder={ex.messageDraftPlaceholder}
                  className="mt-1.5 w-full rounded-koos border border-control-line bg-surface p-3 text-sm text-ink placeholder:text-muted"
                />
              </div>
              <div>
                <label
                  htmlFor="local-desired-feeling"
                  className="block text-xs font-semibold text-ink"
                >
                  {ex.messageNeedLabel}
                </label>
                <input
                  id="local-desired-feeling"
                  type="text"
                  value={desiredFeeling}
                  onChange={(e) => setDesiredFeeling(e.target.value)}
                  placeholder={ex.messageNeedPlaceholder}
                  className="mt-1.5 min-h-[44px] w-full rounded-koos border border-control-line bg-surface px-3.5 text-sm text-ink placeholder:text-muted"
                />
              </div>
              {(draftMessage.trim() || desiredFeeling.trim()) && (
                <div className="rounded-koos border border-line bg-surface p-3 text-xs leading-relaxed text-ink">
                  <p className="font-semibold">{ex.messagePauseHeading}</p>
                  <ul className="mt-1.5 space-y-1 text-muted">
                    {ex.messagePauseItems.map((line, idx) => (
                      <li key={line}>
                        {idx + 1}. {line}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Optional Early Signals Check for solo track */}
      {config.showEarlySignalsCheck && (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-muted">
            {ex.earlySignalsEyebrow}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            {ex.earlySignalsHint}
          </p>
          <div className="mt-2.5 space-y-2">
            {ex.earlySignals.map((signal) => {
              const checked = Boolean(checkedSignals[signal])
              return (
                <button
                  key={signal}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => {
                    markStarted(style)
                    setCheckedSignals((prev) => ({ ...prev, [signal]: !prev[signal] }))
                  }}
                  className={[
                    'flex min-h-[44px] w-full items-center gap-3 rounded-koos border px-3.5 py-2.5 text-left text-xs transition-colors',
                    checked
                      ? 'border-accent bg-accent-soft font-medium text-ink'
                      : 'border-line bg-raised text-ink hover:border-line-strong',
                  ].join(' ')}
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border text-[10px] font-bold',
                      checked
                        ? 'border-accent bg-accent text-on-accent'
                        : 'border-control-line bg-surface',
                    ].join(' ')}
                  >
                    {checked ? '✓' : ''}
                  </span>
                  <span>{signal}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
