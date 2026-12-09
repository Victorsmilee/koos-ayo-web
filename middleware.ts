import { NextResponse, type NextRequest } from 'next/server'
import {
  EXPERIMENTS,
  EXPERIMENT_COOKIE,
  EXPERIMENT_MAX_AGE_SECONDS,
  assignVariant,
  parseAssignments,
  serialiseAssignments,
} from '@/lib/experiments'

/**
 * Assign split-test variants, once per visitor.
 *
 * MIDDLEWARE, NOT THE PAGE. A Server Component cannot set a cookie in
 * Next.js: only a Server Action, a Route Handler or middleware can. That is
 * not a style preference, it is a thing that already cost an hour on this
 * codebase, where a cookie set from a page was silently never written while
 * the page that read the query parameter still looked like it worked.
 *
 * Only assigns what is missing, so an existing visitor keeps the variant they
 * were shown. Re-rolling on each visit measures confusion, not preference.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  const current = parseAssignments(request.cookies.get(EXPERIMENT_COOKIE)?.value)
  let changed = false

  for (const experiment of Object.values(EXPERIMENTS)) {
    if (!current.has(experiment.id)) {
      current.set(experiment.id, assignVariant())
      changed = true
    }
  }

  if (changed) {
    response.cookies.set(EXPERIMENT_COOKIE, serialiseAssignments(current), {
      httpOnly: false, // the client needs it to report which variant it saw
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: EXPERIMENT_MAX_AGE_SECONDS,
    })
  }

  return response
}

export const config = {
  /*
   * Marketing pages only.
   *
   * The survey and its API are excluded by name. /whatdoyouthink is a
   * research instrument: assigning a visitor to a variant there, even one
   * that changes nothing, puts an experiment cookie on a route whose whole
   * promise is that it carries one strictly necessary cookie and nothing
   * else. Static assets are excluded because they are not visitors.
   */
  matcher: [
    '/((?!whatdoyouthink|api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml)$).*)',
  ],
}
