import { ImageResponse } from 'next/og'

export const runtime = 'nodejs'
export const alt = 'KooS: learn how your relationship actually works'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/**
 * Dynamic 1200x630 OpenGraph share card rendered in KooS brand tokens.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FAF6F2',
          backgroundImage:
            'radial-gradient(circle at 88% 8%, rgba(107, 78, 168, 0.14), transparent 46%), radial-gradient(circle at 12% 92%, rgba(160, 84, 104, 0.10), transparent 44%)',
          padding: '64px 72px',
          color: '#2A2320',
          fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <svg width="64" height="38" viewBox="0 0 120 72">
              <defs>
                <clipPath id="og-lens">
                  <circle cx="46" cy="36" r="24" />
                </clipPath>
              </defs>
              <circle cx="46" cy="36" r="24" fill="#F1ECFB" />
              <g clipPath="url(#og-lens)">
                <circle cx="74" cy="36" r="24" fill="#A05468" opacity="0.45" />
              </g>
              <circle
                cx="46"
                cy="36"
                r="24"
                fill="none"
                stroke="#6B4EA8"
                strokeWidth="4"
              />
              <circle
                cx="74"
                cy="36"
                r="24"
                fill="none"
                stroke="#A05468"
                strokeWidth="4"
              />
            </svg>
            <span
              style={{
                fontSize: '28px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: '#2A2320',
              }}
            >
              KOOS-AYO
            </span>
          </div>
          <span
            style={{
              fontSize: '18px',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#6B4EA8',
            }}
          >
            Relationship Intelligence
          </span>
        </div>

        {/* Main editorial statement */}
        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#2A2320',
            }}
          >
            Learn how your relationship actually works.
          </div>
          <div
            style={{
              marginTop: '24px',
              fontSize: '27px',
              lineHeight: 1.45,
              color: '#655952',
            }}
          >
            See the pattern you fall into when you disagree. Two minutes,
            private by default, no account needed.
          </div>
        </div>

        {/* Bottom architectural hairline bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #E8DFD6',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#655952',
          }}
        >
          <span style={{ fontWeight: 600, color: '#6B4EA8' }}>koos-ayo.com</span>
          <span>Together, with joy.</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
