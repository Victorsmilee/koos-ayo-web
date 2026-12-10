import { useId } from 'react'

/**
 * The mark at the top of the quiz and closing section.
 *
 * Two overlapping circles with the shared lens picked out, the same geometric
 * principle as the wordmark's interlocking O's, drawn with tokens only so it
 * adapts cleanly between light and dark themes.
 */
export default function QuizMark({ className = '' }: { className?: string }) {
  const uid = useId()
  const lensId = `quiz-lens-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <svg
      viewBox="0 0 120 72"
      role="img"
      aria-label="Two overlapping circles, the KooS mark"
      className={className}
    >
      <defs>
        <clipPath id={lensId}>
          <circle cx="46" cy="36" r="24" />
        </clipPath>
      </defs>

      <circle
        cx="46"
        cy="36"
        r="24"
        fill="var(--koos-accent-soft)"
      />
      <g clipPath={`url(#${lensId})`}>
        <circle cx="74" cy="36" r="24" fill="var(--koos-rose)" opacity="0.28" />
      </g>
      <circle
        cx="46"
        cy="36"
        r="24"
        fill="none"
        stroke="var(--koos-accent)"
        strokeWidth="2.4"
      />
      <circle
        cx="74"
        cy="36"
        r="24"
        fill="none"
        stroke="var(--koos-rose)"
        strokeWidth="2.4"
      />
    </svg>
  )
}
