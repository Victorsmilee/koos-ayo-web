import { createHash } from 'node:crypto'

/**
 * A soft limit on how often the same follow-up email can be saved.
 *
 * Audit F-32 / INF-36, 30 Dec 2026: `saveEmail` in `whatdoyouthink/actions.ts`
 * had no limit at all, so a script could insert the same address into the
 * contacts table as many times as it liked.
 *
 * This is deliberately an IN-MEMORY, PER-INSTANCE limit, nothing more:
 * - It never writes the address anywhere. The address is hashed, the hash is
 *   held only in this module's memory for the window below, and nothing is
 *   persisted, logged, or sent anywhere. The privacy notice's promise that we
 *   never log an email stays true.
 * - A serverless deployment can run more than one instance, so this does not
 *   claim to stop every repeat across the whole fleet; it stops the easy
 *   case, a script hammering one instance, without adding a shared store the
 *   notice would then have to describe. A stronger, cross-instance limit
 *   would need a new piece of infrastructure and its own ROPA entry; this
 *   does not reach for one for a survey follow-up address.
 */

const WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const MAX_SAVES_PER_WINDOW = 3

const seen = new Map<string, number[]>()

function hash(email: string): string {
  return createHash('sha256').update(email.trim().toLowerCase()).digest('hex')
}

function prune(timestamps: number[], now: number): number[] {
  return timestamps.filter((t) => now - t < WINDOW_MS)
}

/**
 * True when another save for this address should be allowed right now.
 * Records the attempt either way is wrong; only an allowed save counts
 * toward the limit, so a string of refusals cannot itself exhaust it.
 */
export function allowSurveyEmailSave(email: string): boolean {
  const now = Date.now()
  const key = hash(email)
  const timestamps = prune(seen.get(key) ?? [], now)

  if (timestamps.length >= MAX_SAVES_PER_WINDOW) {
    seen.set(key, timestamps)
    return false
  }

  timestamps.push(now)
  seen.set(key, timestamps)

  // Keep the map from growing without bound across a long-lived instance.
  if (seen.size > 5000) {
    for (const [k, v] of seen) {
      if (prune(v, now).length === 0) seen.delete(k)
    }
  }

  return true
}
