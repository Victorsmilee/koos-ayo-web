'use client'

import Link from 'next/link'
import { ctaClass, ButtonArrow } from '@/components/ui/button'
import { useLocale } from '@/components/locale-provider'
import { safetyResourcesOpened } from '@/lib/events'
import { localePath } from '@/lib/i18n'
import { getQuizDictionary } from '@/lib/locales/quiz'
import { SAFETY_HREF } from '@/lib/nav'
import type {
  DistressAssessment,
  ReflectionTrack,
  SafetyCheckChoice,
  SafetyTier,
} from '@/lib/quiz-engine'

/**
 * Safety-Aware Routing and strictly unstored client-side Safety Check.
 *
 * PRIVACY GUARANTEE
 * The user's selection here lives strictly in React state in browser memory.
 * It is never written to cookies, localStorage, sessionStorage, Supabase, or analytics.
 */
export default function QuizSafetyPanel({
  track,
  distress,
  safetyChoice,
  tier,
  onSelectSafety,
  onFocusBoundaries,
}: {
  track: ReflectionTrack
  distress: DistressAssessment
  safetyChoice: SafetyCheckChoice
  tier: SafetyTier
  onSelectSafety: (choice: SafetyCheckChoice) => void
  onFocusBoundaries: () => void
}) {
  const { locale, pseudo } = useLocale()
  const quizDict = getQuizDictionary(locale, pseudo)
  const copy = quizDict.ui.safety
  const safetyHref = localePath(locale, SAFETY_HREF)

  if (tier === 'safety_first') {
    return (
      <section
        aria-labelledby="safety-first-heading"
        className="mt-7 rounded-koos border-2 border-accent bg-accent-soft p-5 sm:p-6"
      >
        <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
          {copy.firstEyebrow}
        </p>
        <h2
          id="safety-first-heading"
          className="mt-2 font-serif text-2xl leading-tight text-ink sm:text-3xl"
        >
          {copy.firstHeading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink">{copy.firstBody}</p>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink">
          {copy.firstBullets.map((line) => (
            <li key={line} className="flex gap-2.5">
              <span aria-hidden="true" className="text-accent">
                &middot;
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={safetyHref}
            onClick={() => safetyResourcesOpened('safety_mode')}
            className={ctaClass('primary', 'w-full sm:w-auto')}
          >
            <span>{copy.openResourcesCta}</span>
            <ButtonArrow />
          </Link>
          <button
            type="button"
            onClick={() => onSelectSafety('safe')}
            className="min-h-[44px] rounded-koos border border-control-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {copy.returnExerciseCta}
          </button>
        </div>
      </section>
    )
  }

  return (
    <section aria-labelledby="safety-check-heading" className="mt-7 space-y-4">
      {tier === 'wellbeing_check' && (
        <div className="rounded-koos border border-line-strong bg-accent-soft p-5">
          <p className="text-xs font-semibold uppercase tracking-eyebrow text-accent">
            {copy.wellbeingEyebrow}
          </p>
          <h2 className="mt-1.5 font-serif text-xl leading-snug text-ink">
            {track === 'solo'
              ? copy.wellbeingHeadingSolo
              : copy.wellbeingHeadingPartnered}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink">
            {copy.wellbeingBody}
          </p>
          {locale === 'en' && distress.reasons.length > 0 && (
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink">
              {distress.reasons.map((reason) => (
                <li key={reason} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">
                    &middot;
                  </span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onFocusBoundaries}
              className="min-h-[44px] rounded-koos bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover"
            >
              {copy.startBoundariesCta}
            </button>
            <button
              type="button"
              onClick={() => onSelectSafety('safe')}
              className="min-h-[44px] rounded-koos border border-control-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {copy.continueReflectionCta}
            </button>
            <Link
              href={safetyHref}
              onClick={() => safetyResourcesOpened('wellbeing_check')}
              className="inline-flex min-h-[44px] items-center rounded-koos border border-control-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              {copy.freeResourcesCta}
            </Link>
          </div>
        </div>
      )}

      {/* The question sits ABOVE its two answers at every width.
          It used to be a side-by-side row: the buttons were `shrink-0` and
          took most of a 576px result column, which squeezed the question into
          a seven-line ribbon and left a dead block of whitespace beside it on
          desktop. A safety question is the last thing that should be hard to
          read, so it gets the full width and the answers go underneath. */}
      <div className="rounded-koos border border-line bg-raised p-4 sm:p-5">
        <h2 id="safety-check-heading" className="text-sm font-semibold text-ink">
          {track === 'solo' ? copy.quickCheckSolo : copy.quickCheckPartnered}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {copy.quickCheckPrivacy}
        </p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            aria-pressed={safetyChoice === 'safe'}
            onClick={() => onSelectSafety('safe')}
            className={[
              'min-h-[44px] w-full rounded-koos border px-3.5 text-sm font-medium transition-colors sm:w-auto',
              safetyChoice === 'safe'
                ? 'border-accent bg-accent-soft text-ink'
                : 'border-control-line bg-surface text-ink hover:border-accent hover:text-accent',
            ].join(' ')}
          >
            {copy.safeToReflectCta}
          </button>
          <button
            type="button"
            aria-pressed={safetyChoice === 'concern'}
            onClick={() => onSelectSafety('concern')}
            className="min-h-[44px] w-full rounded-koos border border-control-line bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:w-auto"
          >
            {copy.unsureUnsafeCta}
          </button>
        </div>
      </div>
    </section>
  )
}
