'use client'

import { useEffect } from 'react'
import { articleRead, privacyViewed } from '@/lib/events'

/**
 * Fires a single privacy-safe funnel event when a guide or the privacy notice
 * mounts. Sends no cookies, no free text, and no personal data.
 */
export default function PageEvent(
  props: { type: 'article'; slug: string } | { type: 'privacy' },
) {
  const { type } = props
  const slug = type === 'article' ? props.slug : ''

  useEffect(() => {
    if (type === 'article' && slug) {
      articleRead(slug)
    } else if (type === 'privacy') {
      privacyViewed()
    }
  }, [type, slug])

  return null
}
