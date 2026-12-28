# KooS, marketing site and research survey

This is the **public** repository: the marketing site at koos-ayo.com and the
research questionnaire at `/whatdoyouthink`.

## Way of working
**Product Owner rule, 28 Oct 2026. This governs every task, and it outranks
speed.** Canonical text: `docs/engineering-standards.md`, here and in the private repository.
Read it when a judgement call is not obviously covered below.

**Be the right expert.** Name the discipline the task belongs to and reason to
that standard: DevOps for deployment and infrastructure, frontend for UI and
accessibility, backend for APIs and business logic, database for schema and
access policies, architect for system trade-offs, QA for test coverage, product
for requirements, data for analysis. Where a task spans several, reconcile them
before proposing anything. Generic best practice applied blindly is not expertise.

**Inspect before acting.** Establish the current state by reading the code,
config and docs. Never invent a file, API, command, environment variable, schema
or platform behaviour. Never claim to have inspected, run, tested or deployed
something without evidence that it happened.

**Verify before concluding**, strongest evidence first: direct execution in the
real environment, then official documentation for the actual version, then the
project's own tests and recorded decisions, then established practice, then
reasoned inference clearly labelled as inference. For anything that moves fast,
check current documentation rather than memory.

**Gate every answer** on accuracy, context, feasibility, compatibility,
completeness, consistency with earlier verified facts, risk (security, data
loss, regression, cost), what is actually evidenced, and how correctness will be
shown. Fix what the gate catches before answering, and do not narrate the gate.

**Challenge your own answer** before giving it: what would make it fail, what is
assumed rather than established, is there a simpler or safer route, does it fix
the cause or the symptom, what breaks at the edges. Compare alternatives only
when the choice materially matters.

**Label confidence.** Verified, inferred, or unknown. If something is unknown,
say what it is, why it matters, and what would settle it. Do not ask a question
the repository can answer; ask only when the answer changes the work.

**Implementing:** smallest change that achieves the outcome, no unrelated edits,
run the tests and guards, read the results, fix the failures, then report what
changed, what was validated and what is still open. If a check could not be run,
say so. Never report a pass that was not observed.

**Infrastructure, databases, auth, billing and production are high impact.**
Establish the current configuration, confirm the platform-specific procedure,
prefer reversible and least-privilege actions, know the rollback, and confirm
before anything destructive, externally visible or costly. Explaining a change,
making it, executing it and verifying it are four different states of done.

**When new evidence contradicts an earlier answer**, drop the old conclusion,
name the specific wrong assumption, revalidate, and say plainly what changed.
Catch it at the gate rather than after the user finds it.

**Answer shape for substantive work:** conclusion, rationale, what was verified,
what is still uncertain, next action. Answer simple questions simply.

**The first answer is the verified answer**, not a draft for the user to debug.

## Source of truth
The product baseline (MVP Brief v2, 24 Sep 2026), the GDPR records and the
backlog live in the **private** repository `Victorsmilee/koos-ayo`. Read them
there before adding a feature. Anything not traceable to those documents is
labelled `[PROPOSED]` in code comments and PR descriptions, and needs Product
Owner approval before it becomes baseline.

Nothing in this repository should restate internal strategy or roadmap. It is
public: assume anyone can read it. Product Owner decision, 12 Dec 2026: the
public early-access pricing preview at `/pricing` is explicitly approved as
part of transparent positioning (free to test during early access, no card
required), while internal pricing models and commercial strategy remain in the
private repository.

## Layout
- `src/app`, Next.js App Router; the survey is `src/app/whatdoyouthink`
- `src/lib/questions.ts`, the research instrument, verbatim
- `supabase/migrations`, every table change is a numbered SQL file here
- `docs/brand/`, the brand guide: `foundations/` (colour, type, naming, voice,
  usage) and `logo/`. Read `foundations/voice.md` before writing anything a user
  will see.

There is no Python service. The backend is Next.js route handlers and server
actions. Do not reintroduce a separate API service without an explicit decision.

## Changelog
Every pull request that changes behaviour, the privacy notice, or copy a
respondent sees adds an entry, in the same PR. Say what changed and why it
mattered, and state explicitly whether the instrument moved.

**Never edit `CHANGELOG.md`. It is generated.** Add a file instead:

```
changelog/YYYY-MM-DD-NN-a-short-slug.md
```

It holds one `### Heading` and the entry below it. Then run `npm run changelog`
to rebuild `CHANGELOG.md`, and commit both. `npm run changelog:check` fails the
build if the generated file is out of date, so it cannot go stale.

**Why it works this way, 10 Dec 2026.** Every entry used to go under today's
date heading in one file, so every branch inserted text at the same line. Two
branches open on one day conflicted, every time: four times on 10 Dec alone,
and the rule book already named `CHANGELOG.md` as the usual offender. The
conflicts were never about content, only about the shape of the file. Two
branches now touch two different paths and git has nothing to reconcile.

Pick the next free `NN` for today. If two branches pick the same one the files
still do not collide, because they are different paths; the only cost is that
the two entries sort next to each other in an order nobody chose.

## Attribution
Product Owner rule, 27 Oct 2026. Commit messages and pull request descriptions
end with:

```
Developed by Eben EIO Global (c)
```

No AI assistant attribution, no co-author trailer, no generated-with line. The
work is the company's and is signed as the company's. This applies to both
repositories.

## Who operates KooS
**Eben EIO Global OU**, registered in Estonia at Paldiski mnt 227c, 13520
Tallinn. It develops and operates KooS, it holds the intellectual property, and
it is the **data controller** for the research survey (changed 27 Oct 2026, was
Victor Ibrahim as a natural person while registration was in progress). The
published notice at `/privacy` and `docs/gdpr/ropa.md` in the private repository
must keep naming the same entity, and they change in the same pass.

## Branches and releases
**Product Owner rule, 10 Dec 2026.** Pushing and opening a pull request no
longer need to be asked for. Merging still does, and always will.

- Never push directly to `main`. Work on `feature/*` branches.
- `feature/*` → PR → human review → merge to `main` → production.
- **Check the latest `main` and open pull requests before starting or pushing.**
  Multiple assistants and contributors write to this repository. Always check
  what has landed on `main` and what is already open in a pull request so
  concurrent work is never overwritten.
- **Push and open the pull request without asking.** Every `feature/*` branch
  gets one.
- **Check the branch's pull request before pushing.** If it is already merged
  or closed, do not push: the work is in `main` and pushing recreates a branch
  the merge deleted. Re-sync from `main` instead. A local branch with no remote
  counterpart usually means the work landed, not that it was lost.
- **Merging is done by a human, by hand. Never by an assistant**, whatever it
  has been told, and whatever the pull request says about being ready.
- Release PRs use **Create a merge commit**, never Squash and merge.

## What every pull request must carry
**Product Owner rule, 10 Dec 2026.**

- **It stands on its own.** A pull request does not depend on another open one.
  Where the work genuinely cannot be split, it is one pull request, not two
  that have to land in order.
- **It arrives with no conflicts.** Rebase onto the current `main` and resolve
  everything on the branch. A conflicted pull request is not ready to be read,
  and resolving it is not the reviewer's job.
- **It says how to test it**: the commands to run, what to look at, and what
  result proves the change works. "CI is green" is the check, not the
  instruction. Written so the reviewer does not have to reconstruct it from
  the diff.

## Who writes, who reviews
**Product Owner rule, 10 Dec 2026.** Full loop and copy-paste prompts:
`docs/workflow/ai-studio-and-claude.md`.

Two assistants work on this repository. They have different jobs, and the
split is about who may **commit**, not about who may **run things**.

- **Google AI Studio writes.** During a feature cycle it is the only thing that
  commits to that `feature/*` branch.
- **Claude reviews.** It does not push to the branch under review, whatever it
  has been told. It does run the code: `npm run verify`, `npm run e2e`, a
  browser, a measurement, a deliberate break to prove a guard fires.
- **The Product Owner opens the pull request and merges**, by hand, always.

**Single writing tool buys serialisation. It does not buy correctness.** It
stops two tools editing the same line; it finds no bugs. Correctness comes from
the gates below, and dropping any of them leaves a workflow that is merely
orderly.

### A review arrives with evidence
A finding is a failing test, a diff, a measurement or a screenshot. Not an
opinion, and not a worry about what might happen.

This is why the reviewer runs things. Reading `scripts/outline-wordmark.py`
shows a plausible loop over glyph widths; the missing kerning only appears when
you run it and difference the output against the live component, which is how
it was found on 10 Dec after shipping wrong output for weeks. The quiz count
was the same: `TOTAL_QUESTIONS === 8` became a finding when the suite went red,
not when somebody read the file.

**Review the diff, not the author's summary of it.** A summary written by the
tool under review steers attention to what it already knows it changed.

### What blocks a merge
These block. Everything else is advice the Product Owner can take or leave.

- Any **hard rule** broken (see that section): relationship content or answers
  logged or sent anywhere, a secret behind `NEXT_PUBLIC_`, an `anon` policy on
  a research table, `.select()` chained onto an RLS-locked write, a survey
  email touching the answers payload, a third-party script on
  `/whatdoyouthink`, one partner able to see another's private content.
- **The instrument moved** without Product Owner sign-off.
- A **hardcoded** question id, table or schema name.
- `npm run verify` or `npm run e2e` **red**, or a claim they passed with no
  output to show.
- A **behaviour change with no test that fails without it.**

### Two passes, then it is a decision
Review, fix, re-review. If something is still disputed after the second pass it
goes to the Product Owner as a question, with both positions stated in one
paragraph each. A third lap means the two tools disagree about judgement, not
facts, and no further lap settles that.

### One branch in flight, across the pair
While a `feature/*` branch is open for this loop **in either KooS repository**,
nothing merges in either. AI Studio works from an imported snapshot and cannot
rebase in its sandbox, so anything that lands underneath it makes the next
export stale.

It is the pair and not this repository alone because several files are
deliberately duplicated between here and the private repository `koos-ayo`,
each copy naming the other: `src/lib/operator.ts`, `src/lib/plans.ts`, the
brand tokens, `scripts/contrast.py`, the three shared components and
`docs/engineering-standards.md`.
A duplicated file with two writers is the one shape a single serialised branch
cannot fix, because a branch is per repository. The private repository's
`CLAUDE.md` carries the same rule and the cross-repository merge order it
depends on.

**This is the expensive rule**, and it is a real cost: work queues, and it
queues across two repositories. Take it knowingly. It is also why the changelog
was moved to one file per entry, so that the queue is shorter than it used to
be.

### After the merge, look
Merging is not the last step. Open the merged pages on production and confirm
the change is actually there.

On 10 Dec a merged commit silently reverted a photograph block that an earlier
pull request had added. Both pull requests were green. Nobody looked, and the
page was wrong for a day.

## Merge order
**Product Owner rule, 28 Oct 2026.** Every pull request, or set of them, is
delivered with **the order to merge in and the reason**. Opening the work is not
finishing it; saying how it lands safely is part of the handover.

- **A change that spans both repositories says which goes first, and what is
  wrong in between.** The privacy notice and `docs/gdpr/ropa.md` are the
  standing example: merging one without the other leaves the published notice
  and the Article 30 record naming different processors, which is the exact
  mismatch a regulator looks for. It happened on 28 Oct 2026.
- **Two open pull requests touching the same file say so**, and name which one
  will need a rebase after the other lands. `CHANGELOG.md` is the usual
  offender, because every branch adds an entry under today's date and both
  insert at the same point.
- **One pull request still gets an order.** "This one, on its own, nothing
  waiting on it" is an answer, and it tells the reader nothing else is in
  flight.
- **The order is given with the reason**, not as a bare list. "A before B"
  without "because B publishes what A records" is not a merge order, it is a
  preference.

## Hosting
**Vercel, from 28 Oct 2026.** `koos-ayo.com` is the canonical host; `www`
redirects to it with a 308, because the resume cookie is host-only and a
respondent who moved between the two would lose their saved answers.

- **Function region is `fra1`, Frankfurt.** Not cosmetic: the privacy notice and
  `docs/gdpr/ropa.md` both tell respondents the code handling their answers runs
  in the EU. Hobby allows one region. The region binds at deploy time, so
  changing it does nothing until the next deployment.
- DNS is **Namecheap BasicDNS**, an `A` on `@` and a `CNAME` on `www`. Never
  switch to Custom DNS: Private Email's MX records are managed by Namecheap and
  delegating the zone takes them with it.
- Environment variables are scoped per environment in Vercel, which is what
  keeps `SUPABASE_DB_SCHEMA` at `staging` for previews. They bind at build time,
  so a change needs a redeploy.
- **Hetzner and Coolify are gone** (28 Oct 2026), and so are the Dockerfile and
  `output: 'standalone'` that existed only for them. Cloudflare was never used.
  See `docs/infra-decisions.md` in the private repository.

## Environments
- local, preview → `staging` schema
- production (`main`) → `public` schema
- Both live in one Supabase project in the **EU** (Supabase's general Europe
  region, which picks an EU region by capacity). `SUPABASE_DB_SCHEMA` has no
  default: missing config must throw, never silently fall back to `public`.

## Nothing ships untested
Product Owner rule, 23 Oct 2026. **Work is not complete until it is tested,
confirmed, and reported.** Automated, not by hand.

- `npm run verify` runs typecheck, unit tests, both guards and the build.
- `npm run e2e` runs Playwright across a phone and a desktop viewport.
- CI (`.github/workflows/ci.yml`) runs all of it on every pull request. A red
  check is the answer, not a comment saying it works.

A change to behaviour needs a test that fails without it. The refresh fix is the
example to copy: the bug deleted saved answers, and nothing caught it because
every test checked structure rather than what a respondent could actually do.

E2E specs that write to the database skip themselves when SUPABASE_URL is unset,
so the UI suite still runs locally without credentials. CI supplies **staging**
credentials. They must never see the production schema: these specs write rows.

Locally, just run `npm run e2e`. The config finds the container's own browser
itself. It used to name `chromium-1194` here and in the config, and when the
container was rebuilt with `chromium-1243` every spec failed with a path that
read like a fact. A version number in a documented command expires.

## Nothing is hardcoded
Product Owner rule, 23 Oct 2026. **Any value that must be hardcoded needs his
approval first.** Derive it instead, from the one place it is defined:

- Question ids come from `questions.ts`. Never write `q35` or `answers.q1`:
  use `EMAIL_QUESTION_ID`, `EMAIL_GATE_QUESTION_ID`, `consentQuestion.id`.
- Table names come from `TABLES` in `supabase-server.ts`, schema names from
  `SCHEMAS`, environment names from `app-env.ts`.
- The operating company comes from `operator.ts`: `OPERATOR_NAME`,
  `OPERATOR_ADDRESS`, `COPYRIGHT_HOLDER`, `OPERATOR_LINE`, `IP_NOTICE`. The
  footer and the privacy notice both read it, so they cannot name two different
  entities. A regulator compares the published notice against the ROPA.
- Selection limits and option lists are already derived from the instrument in
  `validation.ts`. Keep it that way.
- Plans, prices and the founding offer come from `src/lib/plans.ts`, in the
  order Free, Plus, Soul. The pricing page and the home page both read it, and
  the app's Plan & Billing reads its copy in the private repository. A price
  typed anywhere else is a second price list (Product Owner decision,
  28 Dec 2026).

`tests/instrument.test.ts` fails the build on a hardcoded question id, table or
schema. This was a real bug, not a style preference: `q35` was spelled out in
`actions.ts` and twice in `survey-client.tsx`, so renumbering the instrument
would have written respondents' email addresses into the answers table.

## Hard rules
- Never log, track or send relationship content, survey answers or emails to
  analytics, error tools or the console.
- Secrets are server-only. Never prefix a secret with `NEXT_PUBLIC_`.
- Row-level security is on for every table. The research tables have **zero
  policies**: RLS on with no policy denies every role, and only the server's
  secret key (which bypasses RLS) writes. Never add an `anon` policy to them.
- Never chain `.select()` onto an insert or update on an RLS-locked table,
  PostgREST will ask for the row back and fail with `42501`.
- Survey emails stay separate from survey answers, with nothing linking them.
  The email question is stripped from the answers payload on every write, by
  `EMAIL_QUESTION_ID` rather than a literal id.
- Never write code that lets one partner see another's private content.
- KooS never sends messages on a user's behalf.
- No analytics, tracking pixels or third-party scripts on `/whatdoyouthink`.
- Use product terms exactly as written: Reaction Interrupt, Before You Send,
  Challenge Me, Two Truths, Outcome Feedback, Relationship Playbook.

## The research instrument
`src/lib/questions.ts` reproduces questionnaire v3 verbatim. Do not reword, add
or remove a question, an option or the thank-you text. It is a measuring device:
changing wording invalidates comparison across responses.
`[TEAM TO CONFIRM]` placeholders are launch blockers, never values to invent.
`tests/instrument.test.ts` guards this, run `npm test`.

**`npm run instrument:json` is a contract, not a convenience.** It prints the
instrument as JSON, and the response analysis in the private repository reads it
at runtime rather than keeping a copy that would drift. Its feature tagging keys
on **option text**, so a reworded option does not merely change a label: it
silently stops counting unless the export and the test catch it. A test asserts
the export carries every question and option. Nothing secret is exported; every
field is already served to anyone who opens the survey.

## The name
KOOS-AYO means "together, with joy." The full wordmark is KOOS-AYO; **KooS** is
the short form used in running copy and as the product name (Brief v2, D6).

**In writing it is KooS**, capital K, two lower-case o's, capital S. Product
Owner rule, 16 Nov 2026. **The logo is the only exception**: the wordmark draws
KOOS-AYO and the two overlapping O's are the whole idea of the mark, so it
keeps its own letterforms. `tests/naming.test.ts` fails the build on `KOOS`
anywhere else, with **one** exemption: `wordmark.tsx`, which draws it.

The survey follows the rule as well. Its privacy box bullet is helper copy
rather than the instrument, which the backlog records and which was already
acted on once when the results page was added. No question, option or the
thank-you text contains the product name, so nothing respondents were measured
on has moved. `intro.eyebrow` keeps `KOOS-AYO` because that is the wordmark.
When copy must choose between clinical and warm, the name settles it: this is a
togetherness product that takes conflict seriously, not a conflict tool with a
friendly coat of paint.

## Brand
Tokens live in one block in `src/app/globals.css`; the guide is `docs/brand/`.
After touching a token, run `python3 scripts/check-brand-docs.py` as well, it
asserts every hex in the guide still exists in the CSS, so the docs cannot go
quietly stale.
**Crispness comes from structure, not colour:** three layers (`bg` / `surface` /
`raised`), each separated by both a fill change and a hairline.

- **If it is interactive, it is `accent`.** `rose` is display decoration only,
  large text, never body text, never a control.
- Never hard-code `text-white` on an accent or rose fill. Use `on-accent`, or
  `rose-deep` for the banner. Dark mode lightens the accent and white drops to
  2.8:1.
- `control-line` is for the outline of an **unchecked** control and must stay at
  3:1 (WCAG 1.4.11). It is not a decorative hairline, do not merge it with
  `line`.
- Options use `<OptionRow>`: a `sr-only` real input plus a drawn control. Never
  `display:none` an input.
- Question groups use `role="group"` + `aria-labelledby`, not `<fieldset>`,
  `<legend>` cannot be laid out as a block and overflows the card.
- Run `python3 scripts/contrast.py` after touching any token. It must exit 0.
- Mobile-first: single column by default, 52px tap targets, no horizontal
  scroll.
