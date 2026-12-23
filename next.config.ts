import type { NextConfig } from 'next'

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
