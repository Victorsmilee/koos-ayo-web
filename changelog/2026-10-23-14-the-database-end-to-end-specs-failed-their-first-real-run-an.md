### The database end-to-end specs failed their first real run, and were wrong
They shipped unproven, as their commit said, because they need a database and
could not be run where they were written. CI ran them for the first time and six
failed.

**The app was fine.** `getByText(/section 3 of 8/i)` matched two nodes, the
eyebrow and the progress bar, and Playwright's strict mode refuses a locator
that resolves to more than one. The only production change here is a
`data-testid` on the progress count, which is the authoritative one.

Rewritten while fixing it:

- Section numbers and the total come from `sections`, not typed into the spec.
  Writing "of 8" into a test is the same mistake as writing it into the app.
- `answerSection` now waits for the indicator to change rather than clicking
  Next and assuming. A slow save looked identical to a broken page, which is
  part of why the first failures were ambiguous.
- The limit and email-gating specs derive which question and which section they
  need from the instrument, so renumbering cannot silently point them at the
  wrong one.


