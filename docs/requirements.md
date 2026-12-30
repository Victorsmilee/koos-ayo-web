# Requirements: the marketing site and the research survey

**What this is.** A record of what has actually been built in this
repository and is on `main`. One line per requirement, each traceable to
code, a test or a decision.

**This repository is public.** Nothing here restates internal strategy or
roadmap. The product baseline, the GDPR records and the backlog live in the
private repository `Victorsmilee/koos-ayo`, and its own `docs/requirements.md`
covers the app.

**Status vocabulary.** **Built** means the code is on `main` and a test
covers it. **Built, unverified** means the code is there and no test fails
without it. **Closed** means the window for changing it has passed.
**Not met** means it is open work.

Last reviewed 30 December 2026. The route and test inventories below were
read from the repository, not typed from memory.

---

## 1. The public site

Eighteen routes: `/`, `/about`, `/contact`, `/guides`, `/guides/[slug]`,
`/how-it-works`, `/our-story`, `/pricing`, `/privacy`, `/products`,
`/products/[slug]`, `/research`, `/results`, `/safety`, `/terms`,
`/therapists`, `/whatdoyouthink`, `/your-pattern`.

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 1.1 | Every route answers, names itself, and fits the screen on a phone and a desktop | Built | `e2e/ui.spec.ts` and `e2e/flows.spec.ts`, run at both viewports |
| 1.2 | The home page states what KooS is for without leaning on what a partner does not know | Built | `tests/homepage.test.ts` |
| 1.3 | Titles, descriptions and canonical URLs are set per route | Built | `tests/seo.test.ts` |
| 1.4 | `/pricing` shows the early-access preview: free to test, no card required | Built | Product Owner decision, 12 Dec 2026 |
| 1.5 | `/safety` lists crisis and support services, with a market-aware directory | Built | `safety-market-resources.tsx` |
| 1.6 | `/terms` covers the information site, the quiz and the survey | Built | it says plainly there is no account to create here |
| 1.7 | `/privacy` covers The AYO Relationship Study and nothing else | Built | the account is a different activity, recorded separately |
| 1.9 | Log in and Create an account are in the header, the phone menu and the footer except on the survey, and on the pattern check, whose result has its own that carry the pattern | Built | `e2e/account-links.spec.ts`, 30 Dec 2026 |
| 1.10 | Every declared analytics event is raised somewhere, and none on the survey | Built | `tests/events-have-callers.test.ts` |
| 1.11 | A failed page is noticed: both sites are checked every 15 minutes | Built, unverified | `.github/workflows/uptime.yml`; it runs only once it is on `main` |
| 1.12 | The therapist forms never say a message was sent; the person's own email program sends it | Built | `e2e/account-links.spec.ts` |
| 1.8 | The default title and the manifest still say "KooS: learn how your relationship works" | **Not met** | stale against 1.2 |

## 2. The research instrument

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 2.1 | `src/lib/questions.ts` reproduces questionnaire v3 verbatim | Built | `tests/instrument.test.ts` |
| 2.2 | No question, option or the thank-you text may be reworded, added or removed | **Closed** | the collection window closed 23 Oct 2026; changing wording now invalidates comparison across responses already given |
| 2.3 | Two questions were added 23 Oct 2026, before any response was collected; old Q34 to Q36 became Q36 to Q38 | Built | `docs/research-questionnaire.md` carries the delta |
| 2.4 | `[TEAM TO CONFIRM]` placeholders are launch blockers, never values to invent | Built | guarded |
| 2.5 | `npm run instrument:json` exports every question and option, and the analysis in the private repository reads it at runtime rather than keeping a copy | Built | a contract, not a convenience; a test asserts the export is complete |
| 2.6 | No product name appears in a question, an option or the thank-you text | Built | `intro.eyebrow` keeps `KOOS-AYO` because that is the wordmark |

## 3. The survey, `/whatdoyouthink`

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 3.1 | A respondent's answers survive a refresh | Built | the bug that deleted them is the example the test suite is built around |
| 3.2 | The email question is stripped from the answers payload on every write, by `EMAIL_QUESTION_ID` and never a literal id | Built | `q35` was once spelled out in three places; renumbering would have written addresses into the answers table |
| 3.3 | Survey emails are stored apart from survey answers, with nothing linking them | Built | two tables, no join key |
| 3.4 | No analytics, tracking pixel or third-party script on `/whatdoyouthink` | Built | hard rule |
| 3.5 | Selection limits and option lists are derived from the instrument, never retyped | Built | `validation.ts` |
| 3.6 | Question ids, table names and schema names are never hardcoded | Built | `tests/instrument.test.ts` fails the build on any of the three |
| 3.7 | The resume cookie is host-only, so `www` redirects to the canonical host with a 308 | Built | a respondent moving between the two would otherwise lose their answers |

## 4. The pattern quiz, `/your-pattern`

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 4.1 | The quiz runs and produces a result a person can read | Built | `tests/quiz.test.ts`, `tests/quiz-engine.test.ts` |
| 4.2 | **No question, help text or option mentions faith, religion or belief** | Built | a test fails the build if any does. If it ever fails, delete the question rather than relax the test |
| 4.3 | The question count is derived, not asserted as a constant | Built | `TOTAL_QUESTIONS === 8` became a finding when the suite went red |
| 4.4 | A result can be claimed into an account without the answers being re-entered | Built | the claim token; the account side is in the private repository |
| 4.5 | The quiz has its own lawful basis, Article 6(1)(a) consent, separate from the account's 6(1)(b) | Built | someone taking a quiz on a landing page has no contract and may never have one |
| 4.6 | The quiz's published section lives here; its Article 30 entry lives in the private repository, and the two move in the same pass with the record first | Built | process rule |

## 5. Data protection

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 5.1 | The research tables have RLS on with **zero policies**, so every role is denied and only the server's secret key writes | Built | CI applies the migration to real Postgres and asserts it |
| 5.2 | No `anon` policy on a research table, ever | Built | same |
| 5.3 | No `.select()` chained onto an insert or update on an RLS-locked table | Built | PostgREST would ask for the row back and fail `42501` |
| 5.4 | No secret is prefixed `NEXT_PUBLIC_` | Built | guarded |
| 5.5 | Relationship content, answers and emails never reach analytics, an error tool or the console | Built | hard rule |
| 5.6 | The published notice and `docs/gdpr/ropa.md` in the private repository name the same controller, changed in the same pass | Built | **Eben EIO Global OÜ** from 27 Oct 2026; four files move together |
| 5.7 | `/results` is safe to be public because this site holds no credential and never queries the research tables | Built | the dashboard is a working file in the private repository and the site must not grow an equivalent route |
| 5.8 | Three processor DPAs and Supabase backup retention | **Not met** | `[TEAM TO CONFIRM]` |
| 5.9 | The 28 Oct production test rows | **Not met** | still to be deleted |

## 6. Brand

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 6.1 | **This repository holds the canonical tokens.** Brand changes are made here first, then brought to `apps/app` in the same pass | Built | process rule |
| 6.2 | Tokens live in one block in `src/app/globals.css`; `check-brand-docs.py` asserts every hex in the guide still exists in the CSS | Built | 58 colour references checked |
| 6.3 | `python3 scripts/contrast.py` exits 0 after any token change, in `npm run verify` and in CI in both repositories | Built | a token changed in one repository and not the other surfaces as a contrast failure |
| 6.4 | Three layers (`bg` / `surface` / `raised`), each separated by a fill change and a hairline | Built | crispness comes from structure, not colour |
| 6.5 | If it is interactive, it is `accent`. `rose` is display decoration only, never a control, never body text | Built | guarded |
| 6.6 | Never hard-code `text-white` on an accent or rose fill | Built | dark mode lightens the accent and white drops to 2.8:1 |
| 6.7 | `control-line` stays at 3:1 and distinct from `line` (WCAG 1.4.11) | Built | it is not a decorative hairline |
| 6.8 | Options use `<OptionRow>`: an `sr-only` real input plus a drawn control, never `display:none` | Built | guarded |
| 6.9 | Question groups use `role="group"` and `aria-labelledby`, not `<fieldset>` | Built | `<legend>` cannot be laid out as a block and overflows the card |
| 6.10 | Mobile-first: single column, 52px tap targets, no horizontal scroll | Built | `tests/control-alignment.test.ts` |
| 6.11 | In writing it is KooS; `tests/naming.test.ts` fails on `KOOS` anywhere but `wordmark.tsx` | Built | the logo is the only exemption |
| 6.12 | The app icon is the two connected O's in the accent, drawn from the wordmark's own geometry | Built | `tests/wordmark.test.ts` compares the ratios |
| 6.13 | `docs/brand/foundations/typography.md` no longer contradicts itself about serifs: Lora went, Fraunces stayed | Built | corrected 30 Dec 2026 |
| 6.14 | Page titles are 28px, as they now are in `apps/app` | **Not met** | the token was applied only in the app |

## 7. Testing and delivery

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 7.1 | `npm run verify` runs typecheck, unit tests, both guards and the build | Built | every file in `tests/` |
| 7.2 | `npm run e2e` runs Playwright across a phone and a desktop viewport | Built | the config finds the container's own browser; a version number in a documented command expires |
| 7.3 | CI runs all of it on every pull request. A red check is the answer, not a comment saying it works | Built | `.github/workflows/ci.yml` |
| 7.4 | A behaviour change has a test that fails without it | Built | process rule |
| 7.5 | E2E specs that write to the database skip themselves when `SUPABASE_URL` is unset; CI supplies **staging** credentials, never production | Built | these specs write rows |
| 7.6 | `CHANGELOG.md` is generated from `changelog/`, one file per entry, never edited | Built | `npm run changelog:check` fails the build if it is stale |
| 7.7 | `check-claims.py` has a gap | **Not met** | open |

## 8. Hosting

| # | Requirement | Status | Where |
| --- | --- | --- | --- |
| 8.1 | Vercel; `koos-ayo.com` canonical, `www` redirects 308 | Built | `tests/hosting.test.ts` |
| 8.2 | Function region is `fra1`, Frankfurt | Built | not cosmetic: the notice and `ropa.md` both tell respondents the code handling their answers runs in the EU. The region binds at deploy time |
| 8.3 | DNS is Namecheap BasicDNS, never Custom DNS | Built | delegating the zone would take Private Email's MX records with it |
| 8.4 | `SUPABASE_DB_SCHEMA` has no default and must throw | Built | `staging` for previews, `public` for production |

---

## Process requirements that apply to both repositories

| # | Requirement |
| --- | --- |
| P1 | **One branch in flight across the pair.** While a `feature/*` branch is open in either repository, nothing merges in either. Several files are deliberately duplicated and a branch is per repository |
| P2 | **Every pull request carries a merge order with the reason.** "A before B" without "because B publishes what A records" is a preference, not a merge order |
| P3 | **A review arrives with evidence**: a failing test, a diff, a measurement or a screenshot |
| P4 | **After the merge, look.** A merged commit once silently reverted a block an earlier pull request had added. Both were green, nobody looked, and the page was wrong for a day |
| P5 | **Merging is done by a human, by hand, never by an assistant** |
| P6 | Commit messages and pull request descriptions end with `Developed by Eben EIO Global (c)`. No assistant attribution |
| P7 | A GDPR record and its published notice move in the same pass, and the record lands first |
| P8 | Any value that must be hardcoded needs the Product Owner's approval first |
