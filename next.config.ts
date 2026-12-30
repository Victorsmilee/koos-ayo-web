import type { NextConfig } from 'next'

/*
 * Content security policy, 30 Dec 2026, in two halves. The app serves the same
 * one, plus the media sources its voice feature needs.
 *
 * ENFORCED: three rules nothing here relies on breaking. No plugins, no
 * rewriting where relative links point, no framing by others.
 *
 * REPORT ONLY: where scripts, styles and requests may come from. The browser
 * writes a console warning and blocks nothing. 'unsafe-inline' stays because
 * the theme script and Next's own bootstrap are inline.
 */
const ENFORCED_POLICY = "object-src 'none'; base-uri 'self'; frame-ancestors 'self'"
const REPORT_ONLY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
].join('; ')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/safty',
        destination: '/safety',
        permanent: true,
      },
      {
        source: '/:lang(en|es|pt|et|it|yo)/safty',
        destination: '/:lang/safety',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Content-Security-Policy', value: ENFORCED_POLICY },
          { key: 'Content-Security-Policy-Report-Only', value: REPORT_ONLY_POLICY },
          // 23 Dec 2026 audit. Features this site never uses are switched off,
          // so an injected script cannot ask for them either. The app's copy
          // differs in one deliberate place: it allows the microphone for its
          // own origin, for voice input. Nothing here records audio.
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), usb=(), browsing-topics=()',
          },
        ],
      },
      {
        // Reinforce noindex at the HTTP header level for routes excluded from search.
        source: '/(whatdoyouthink|privacy)',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      },
      {
        // Reinforce noindex for every language-prefixed privacy notice route.
        source: '/(en|es|pt|et|it|yo)/privacy',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
        ],
      },
    ]
  },
}

export default nextConfig
