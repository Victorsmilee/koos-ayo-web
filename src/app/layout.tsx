import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter, Montserrat } from 'next/font/google'
import { isNotProduction } from '@/lib/app-env'
import { LOCALE_CONFIG } from '@/lib/i18n'
import { getServerLocale, getServerPseudo } from '@/lib/i18n-server'
import { getUiDictionary } from '@/lib/locales/ui'
import { OPERATOR_NAME } from '@/lib/operator'
import { siteGraphSchema } from '@/lib/schema'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import JsonLd from '@/components/json-ld'
import LanguageSuggestionBanner from '@/components/language-suggestion-banner'
import { LocaleProvider } from '@/components/locale-provider'
import SiteAnalytics from '@/components/analytics'
import './globals.css'

/**
 * Montserrat is the voice of the site: headings, navigation, buttons, body.
 * Inter stays loaded strictly for wordmark.tsx, which draws the logo against
 * Inter Bold's metrics. Fraunces carries optical-size display headlines.
 * latin-ext ensures Estonian, Spanish, Portuguese, Italian, and Yoruba
 * diacritics render crisply without fallback jumps.
 */
const montserrat = Montserrat({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['700'],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  axes: ['opsz'],
  variable: '--font-fraunces',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: 'KooS: learn how your relationship works',
    template: '%s · KooS',
  },
  description:
    'KooS is being built to help you pause before you react, choose a better response, and learn over time what actually works in your relationship.',
  keywords: [
    'relationship communication',
    'relationship conflict coach',
    'disagreement pattern quiz',
    'pause before reacting',
    'relationship reflection',
    'private relationship coach',
    'KooS',
    'KOOS-AYO',
  ],
  authors: [{ name: OPERATOR_NAME, url: SITE_URL }],
  creator: OPERATOR_NAME,
  publisher: OPERATOR_NAME,
  category: 'Relationships & Personal Growth',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'KooS: learn how your relationship works',
    description:
      'Pause before you react, choose a better response, and learn what actually works. Free to test during early access.',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KooS: learn how your relationship works',
    description:
      'See the pattern you fall into when you disagree. Private by default, about two minutes, no account needed.',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf6f2' },
    { media: '(prefers-color-scheme: dark)', color: '#17120f' },
  ],
}

/**
 * Runs BEFORE first paint, blocking, so there is never a theme flash on load.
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getServerLocale()
  const pseudo = await getServerPseudo()
  const ui = getUiDictionary(locale, pseudo)

  return (
    <html
      lang={LOCALE_CONFIG[locale].bcp47}
      className={`${montserrat.variable} ${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLMs.txt"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={siteGraphSchema(locale)} />
        <a href="#main" className="koos-skip">
          {ui.skipToContent}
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
        <LocaleProvider locale={locale} pseudo={pseudo}>
          <LanguageSuggestionBanner />
          {children}
        </LocaleProvider>
      </body>
    </html>
  )
}
