import 'server-only'
import { headers } from 'next/headers'
import {
  DEFAULT_LOCALE,
  LOCALE_HEADER,
  PSEUDO_HEADER,
  isLocale,
  type Locale,
} from '@/lib/i18n'

/**
 * Reads the active locale forwarded by the root `middleware.ts` for the current request.
 * Falls back safely to `DEFAULT_LOCALE` (`en`) when invoked during static
 * analysis or outside a locale-prefixed request.
 */
export async function getServerLocale(): Promise<Locale> {
  try {
    const store = await headers()
    const raw = store.get(LOCALE_HEADER)
    return isLocale(raw) ? raw : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

/**
 * True when `?pseudo=1` stress-test mode is active on the current request.
 */
export async function getServerPseudo(): Promise<boolean> {
  try {
    const store = await headers()
    return store.get(PSEUDO_HEADER) === '1'
  } catch {
    return false
  }
}
