/**
 * The quiz's one cookie: a random id pointing at the visitor's own row, so a
 * refresh does not lose their answers and a later request can find them.
 *
 * PATH IS '/', 23 Dec 2026. It was '/your-pattern', but the quiz is only ever
 * served at '/<locale>/your-pattern': the bare URL 307s to '/en/your-pattern'.
 * A cookie scoped to '/your-pattern' is never sent to '/en/your-pattern'
 * (RFC 6265 path-match, confirmed in Chromium during the audit), so the
 * server never saw it, every save inserted a fresh row, and the notice's
 * "a refresh does not lose your answers" was false. httpOnly, so no script on
 * any page can read it; scoping it wider changes who receives it, not who can
 * read it.
 */
export const QUIZ_COOKIE = 'koos-quiz'
export const QUIZ_COOKIE_PATH = '/'
export const QUIZ_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30
