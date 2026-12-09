import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter, Montserrat } from 'next/font/google'
import { isNotProduction } from '@/lib/app-env'
import SiteAnalytics from '@/components/analytics'
import './globals.css'

// next/font self-hosts Inter at build time: no request to Google at runtime, no
// third-party connection from a visitor's browser, no layout shift. One family
// only, the serif was the main reason the pages read soft rather than sharp.
/**
 * Montserrat is the voice of the site: headings, navigation, buttons, body.
 * Product Owner decision, 9 Dec 2026, replacing Inter in that role.
 *
 * INTER DOES NOT LEAVE. `wordmark.tsx` draws the logo as live <text>, and
 * `docs/brand/logo/font-dependency-test.png` records what happens when the
 * typeface it was drawn against is absent: the letters move, the geometry
 * does not, and the word breaks. So Inter stays loaded for the mark alone.
 * Remove it only by converting the wordmark to outlines first.
 */
const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

/**
 * Fraunces carries question text and section titles, nothing else. The v2
 * redesign dropped a serif for reading soft; soft is what the Product Owner
 * asked for on 26 Oct, so it returns in a narrower role. Options, labels and
 * every control stay Inter, so legibility at 16px on a phone is untouched.
 */
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '600'],
  variable: '--font-fraunces',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://koos-ayo.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'KooS: learn how your relationship works',
    template: '%s · KooS',
  },
  description:
    'KooS is being built to help you pause before you react, choose a better response, and learn over time what actually works in your relationship.',
  openGraph: {
    title: 'KooS: learn how your relationship works',
    description:
      'Pause before you react, choose a better response, and learn what actually works. In development.',
    url: siteUrl,
    siteName: 'KooS',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

/**
 * Runs BEFORE first paint, blocking. This cannot be a React effect: effects run
 * after paint, so the page would visibly flash the wrong theme on every load.
 * Wrapped in try/catch because reading localStorage throws in some private
 * browsing modes, on failure we simply fall back to the system preference.
 */
const themeScript = `
(function(){try{
var s=localStorage.getItem('koos-theme');
var d=window.matchMedia('(prefers-color-scheme: dark)').matches;
var dark=s==='dark'||(s!=='light'&&d);
document.documentElement.setAttribute('data-theme',dark?'dark':'light');
}catch(e){}})();
`.trim()

const appEnv = process.env.NEXT_PUBLIC_APP_ENV
const showEnvBanner = isNotProduction(appEnv)

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the script above sets data-theme on <html>
    // before React hydrates, so the server and client markup differ by design.
    <html lang="en" className={`${montserrat.variable} ${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="koos-skip">
          Skip to content
        </a>
        {/* Everywhere except /whatdoyouthink. See the component for why. */}
        <SiteAnalytics />
        {showEnvBanner && (
          <div
            role="status"
            className="bg-rose-deep px-4 py-1.5 text-center text-sm font-semibold text-white"
          >
            {appEnv === 'staging' ? 'STAGING' : 'PREVIEW'}, not the live site
          </div>
        )}
        {children}
      </body>
    </html>
  )
}
