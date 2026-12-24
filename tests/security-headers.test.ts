import assert from 'node:assert/strict'
import { test } from 'node:test'
import nextConfig from '../next.config'

/**
 * Browser features this site never uses are switched off. 23 Dec 2026 audit.
 * Nothing here records audio, so unlike the app it denies the microphone too.
 */
test('every response carries a Permissions-Policy that switches the unused features off', async () => {
  const rules = await nextConfig.headers!()
  const all = rules.find((rule) => rule.source === '/(.*)')
  const policy = all?.headers.find((h) => h.key === 'Permissions-Policy')?.value ?? ''
  for (const off of ['camera=()', 'microphone=()', 'geolocation=()', 'usb=()', 'browsing-topics=()']) {
    assert.ok(policy.includes(off), `${off} missing from "${policy}"`)
  }
})
