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
 *      spaced rays clear of the Y. The rays used to be hidden below the `sm`
 *      breakpoint, which dropped them on every phone. That was wrong twice
 *      over: the brand rule drops the rays below a rendered width of 120px,
 *      and a viewport breakpoint does not measure how wide the mark is drawn.
 *      Measured on 11 Dec 2026, the header mark is 124px and the footer mark
 *      132px at BOTH 390px and 1440px, identical and both over the minimum,
 *      so the phone was losing joy from the logo for no reason. Width is the
 *      lever: pass `width`, and `e2e/ui.spec.ts` measures the rendered result.
 *   5. Those rays turn, one revolution a minute, via `.koos-halo` in
 *      globals.css. Joy, moving. Off entirely under prefers-reduced-motion,
 *      where an infinite animation has to be stopped rather than sped up.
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
      viewBox={short ? '0 0 130 64' : '0 0 263 64'}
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
            <circle cx="227.6" cy="31.8" r="14.8" fill="none" strokeWidth="5.2" />
            {/*
              The rays turn; the ray coordinates do not. The rotation is a CSS
              transform in `.koos-halo`, so `scripts/outline-wordmark.py` and
              the static outlined asset still carry the exact geometry the
              tests compare against.
            */}
            <g
              className="koos-halo"
              strokeWidth="2.6"
              strokeLinecap="round"
            >
              <path d="M227.6 10.6L227.6 6.2" />
              <path d="M240.1 14.6L242.6 11.1" />
              <path d="M247.8 25.2L251.9 23.9" />
              <path d="M247.8 38.4L251.9 39.7" />
              <path d="M240.1 49.0L242.6 52.5" />
              <path d="M227.6 53.0L227.6 57.4" />
            </g>
          </g>
        </>
      )}
    </svg>
  )
}
