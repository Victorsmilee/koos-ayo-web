import { pseudoLocalize } from '@/lib/i18n'

/**
 * Pseudo-localises every string in a structure, leaving everything else alone.
 *
 * The quiz result carries nested copy (a profile, its bullet lists, its
 * practice) and the layout stress test has to reach all of it. `pseudoLocalize`
 * on its own only takes a string.
 */
export function pseudoLocalizeObject<T>(value: T): T {
  if (typeof value === 'string') {
    return pseudoLocalize(value) as T
  }
  if (Array.isArray(value)) {
    return value.map((item) => pseudoLocalizeObject(item)) as T
  }
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      out[key] = pseudoLocalizeObject(val)
    }
    return out as T
  }
  return value
}
