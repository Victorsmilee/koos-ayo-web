### The staging banner is also a status role

`e2e/wave1-wave2.spec.ts` asserted `getByRole('status')` contains the quiz
feedback acknowledgement, without scoping it. That matched one element locally
and two on CI, because the environment banner in `layout.tsx` is a
`role="status"` as well and only renders when `NEXT_PUBLIC_APP_ENV` is not
production. CI builds with `staging`, so the spec passed every local run and
failed every CI run, on both viewports.

The assertion is now scoped to `main` and reads the expected sentence from the
quiz dictionary rather than matching the two words someone typed. Reproduced
locally by rebuilding with `NEXT_PUBLIC_APP_ENV=staging`, which is the only way
this class of failure is visible before CI.

**A flake in the Spanish quiz walk, fixed at the cause.** The same run reported
"element is not stable", then "element was detached from the DOM", on the
option loop in `e2e/i18n.spec.ts`; it passed on retry. Single-select advances
after a deliberate 320ms delay, and the loop waited a fixed 450ms, which held
locally and lost the race on a slower runner. It now waits for the label it
just clicked to leave the DOM, which is the thing it actually depends on.

**Found while reading the CI log, not fixed here: nothing the pattern check
writes is reaching staging.** Every `quiz-start` insert comes back `PGRST204`,
"column not found in schema cache", and the update path in `quiz-complete`
comes back `42501`. It is not new and it is not from this change: the last
green run on `main`, four days ago, carries 236 of the same errors. Two things
hid it. The quiz is deliberately built so that a failed save never blocks
anyone, and every spec asserted what the visitor sees rather than what was
stored, so a quiz that saved nothing looked identical to one that saved
everything. `variant` is the only column the failing insert names that the
successful insert does not, which points at `0003_quiz_variant.sql` never
having been applied to the `staging` schema, and the `42501` points at the
staging key not bypassing row-level security. Both are environment state
rather than code, both need the database to confirm, and neither is a thing to
guess at from here.
