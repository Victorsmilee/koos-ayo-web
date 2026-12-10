import { useId } from 'react'

/**
 * KOOS-AYO wordmark.
 *
 * The two O's of KOOS overlap, *koos*, together, and the lens is the space they
 * share. The O of AYO carries a precision halo of six rays spaced at 36-degree
 * intervals, *ayo*, joy. One lockup holding both halves of the name.
 *
 * Optical and structural refinements:
 *   1. Unique clipPath id via useId(), preventing duplicate-id collisions when
 *      rendered in header, mobile dialog, and footer on the same document.
 *   2. The rose lens renders underneath both O strokes so the interlocking
 *      rings stay crisp and never clip into the ink linework.
 *   3. Circular O's sit at exact typographic overshoot (cy=31.8, r=14.8) against
 *      Inter Bold's cap height and baseline, linked to AYO by an optically
 *      centred geometric dash rather than a low text hyphen.
 *   4. The AYO O keeps an open counter (never a filled dot) and six evenly
 *      spaced rays clear of the Y, hidden below `sm` where fine strokes close up.
 *
 * Live <text> stays pinned to Inter (--font-inter), self-hosted by next/font.
 */
export default function Wordmark({
  short = false,
  className = '',
  width,
}: {
  /** KOOS alone, the product name (Brief v2, D6). Full wordmark is the company. */
  short?: boolean
  className?: string
  /**
   * Explicit CSS width for small surrounding type (e.g. footer at 14px).
   * Should stay at or above the 120px screen minimum in brand usage rules.
   */
  width?: string
}) {
  const uid = useId()
  const lensId = `koos-lens-${uid.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const label = short ? 'KOOS' : 'KOOS-AYO'

  return (
    <svg
      viewBox={short ? '0 0 130 64' : '0 0 268 64'}
      role="img"
      aria-label={label}
      className={className}
      style={width ? { width, height: 'auto' } : { height: '1.6em', width: 'auto' }}
    >
      <defs>
        <clipPath id={lensId}>
          <circle cx="53" cy="31.8" r="14.8" />
        </clipPath>
      </defs>

      <text
        x="4"
        y="48"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontSize="45"
        fontWeight="700"
        letterSpacing="-1"
        fill="currentColor"
      >
        K
      </text>

      {/* koos: shared rose lens tucked cleanly behind crisp interlocking rings */}
      <g clipPath={`url(#${lensId})`}>
        <circle cx="73" cy="31.8" r="14.8" fill="var(--koos-rose)" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="5.2">
        <circle cx="53" cy="31.8" r="14.8" />
        <circle cx="73" cy="31.8" r="14.8" />
      </g>

      <text
        x="93"
        y="48"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontSize="45"
        fontWeight="700"
        letterSpacing="-1"
        fill="currentColor"
      >
        S
      </text>

      {!short && (
        <>
          {/* Optically centred geometric connector aligned with the O midline */}
          <line
            x1="131"
            y1="31.8"
            x2="142"
            y2="31.8"
            stroke="var(--koos-rose)"
            strokeWidth="4.4"
            strokeLinecap="round"
          />

          <text
            x="150"
            y="48"
            fontFamily="var(--font-inter), system-ui, sans-serif"
            fontSize="45"
            fontWeight="700"
            letterSpacing="-1.2"
            fill="var(--koos-rose)"
          >
            AY
          </text>

          {/* ayo: open O matching KOOS geometry, framed by six 36-degree joy rays */}
          <g stroke="var(--koos-rose)">
            <circle cx="232.6" cy="31.8" r="14.8" fill="none" strokeWidth="5.2" />
            <g className="hidden sm:inline" strokeWidth="2.6" strokeLinecap="round">
              <path d="M232.6 10.6L232.6 6.2" />
              <path d="M245.1 14.6L247.6 11.1" />
              <path d="M252.8 25.2L256.9 23.9" />
              <path d="M252.8 38.4L256.9 39.7" />
              <path d="M245.1 49.0L247.6 52.5" />
              <path d="M232.6 53.0L232.6 57.4" />
            </g>
          </g>
        </>
      )}
    </svg>
  )
}
