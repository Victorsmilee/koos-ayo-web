import { LOCALE_CONFIG, type Locale } from '@/lib/i18n'
import { getUiDictionary } from '@/lib/locales/ui'

/**
 * Honest Tier 1 language availability disclosure shown before app handoff
 * on non-English marketing pages and quiz results.
 *
 * Never renders on Tier 2 locales (English).
 */
export default function Tier1Disclosure({
  locale,
  pseudo = false,
  compact = false,
}: {
  locale: Locale
  pseudo?: boolean
  compact?: boolean
}) {
  const info = LOCALE_CONFIG[locale]
  if (info.releaseTier === 'tier2') return null

  const copy = getUiDictionary(locale, pseudo).tier1Disclosure
  const body = copy.body.replaceAll('{language}', info.nativeName)

  return (
    <div
      role="note"
      data-testid="tier1-language-disclosure"
      className={[
        'rounded-koos border border-line-strong bg-raised text-ink',
        compact ? 'p-3.5 text-xs' : 'p-4 text-sm sm:p-5',
      ].join(' ')}
    >
      <p className="text-[11px] font-semibold uppercase tracking-eyebrow text-accent">
        {copy.eyebrow}
      </p>
      <p className="mt-1 font-semibold leading-snug text-ink">{copy.title}</p>
      <p className="mt-1.5 leading-relaxed text-muted">{body}</p>
    </div>
  )
}
