'use client'

import { Analytics } from '@vercel/analytics/next'
import { usePathname } from 'next/navigation'
import { analyticsAllowed } from '@/lib/analytics-scope'

/**
 * Vercel Analytics, everywhere except the research survey.
 *
 * WHY THIS IS A COMPONENT RATHER THAN A LINE IN THE LAYOUT
 * The root layout is a Server Component and cannot read the pathname, so the
 * exclusion has to happen somewhere that can. Putting `<Analytics />` straight
 * into the layout, as the first attempt did, would have loaded it on
 * /whatdoyouthink as well.
 *
 * WHY THE SURVEY IS EXCLUDED
 * Its published privacy notice says it sets one strictly necessary cookie and
 * carries no analytics. The survey is being retired, but it is live today, 74
 * people have answered it under that notice, and a published promise does not
 * lapse because a plan changed. When the route goes, this check goes with it.
 *
 * WHY VERCEL AND NOT A SEPARATE TOOL
 * No cookie, and no new processor: Vercel already runs the site and is already
 * named in the notice and in the Article 30 record. A different vendor would
 * mean both documents change in the same pass before a single event is sent.
 */

/** The one route that gets no analytics. Checked by a test. */
export const NO_ANALYTICS = '/whatdoyouthink'

export default function SiteAnalytics() {
  // Locale-aware: '/en/whatdoyouthink' is the survey too (23 Dec 2026).
  if (!analyticsAllowed(usePathname())) return null
  return <Analytics />
}
