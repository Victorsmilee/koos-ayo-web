### One middleware, and the faith guard in six languages

The 13 Dec import arrived with locale handling in a new `src/middleware.ts`
while the survey exclusion and the experiment assignment stayed in the root
`middleware.ts`. Next.js runs one or the other, never both, so shipping both
files would have silently dropped whichever it did not pick, with no error
anywhere. The locale handling is merged into the root file instead, and
`/whatdoyouthink` stays out of both matchers.

A test now asserts there is exactly one middleware file. The old test had been
edited to read the new path, which is how a guard stops guarding: it kept
passing while pointing at the wrong file.

**The faith guard follows the copy.** `tests/quiz.test.ts` proved the English
pattern check never asks about faith or religion, which is Article 9 special
category data asked on a public page before anyone has read anything.
Translating the quiz into five more languages put that back out of the English
regex's reach. `tests/i18n.test.ts` now scans every string of all six quiz
dictionaries against a per-language word list, and fails if a locale ships
without one. Estonian deliberately omits `palve`: it is "prayer", but it is
also the stem of "please", and the Estonian copy uses it in that sense.

`allowedDevOrigins` was dropped from `next.config.ts`. It only affects
`next dev`, and the hosts it named were Hetzner-era preview domains that no
longer exist.

**Two end-to-end specs the import left behind.** Choose-up-to-two arrived on
12 Dec, and `negative.spec.ts` still assumed every question advanced on a
single tap, so the solo path stalled forever on the first multi-select. The
same file looked for a "Create an account" link that the result no longer
shows. Both now go through one helper, and the button label is read from the
dictionary rather than typed, which is what would have caught the second one.

**Restored: rationale the import dropped.** Eight files lost explanatory
comments while their code was rewritten, among them the provenance block on the
privacy notice that ties it to `docs/gdpr/ropa.md` section 1 and records the
27 Oct change of controller, the disclosure constraints on `/our-story`, and
the note that a Server Component cannot set a cookie, which cost an hour once.
Every block restored still describes what the code does; nothing was put back
that had stopped being true.

**Three more guards, for rules that were only written down.** The safety answer
is the one question on this site whose answer would be special category data if
it were kept, and two comments said it is never stored with nothing enforcing
them; a test now proves the mid-quiz language draft excludes it and that
neither the quiz engine nor the safety panel reaches a store, a cookie or the
network. The six product terms are asserted to be written exactly, in all six
locale bundles, because a translator lower-casing "Before You Send" to make it
read like a sentence is a likelier failure than a typo in English. And the
locale list that `next.config.ts` has to spell out by hand, because it loads
before the tsconfig path aliases exist, is now checked against `LOCALES`: a
seventh language would otherwise have shipped with an indexable privacy notice
and no `/safty` redirect, with nothing going red.

**Measured, and left as it is for now: every page route is dynamic.** Reading
the locale off a request header means `layout.tsx` reads `headers()`, which
opts the whole tree out of static rendering. On `main` fifteen routes were
prerendered (`/about`, `/how-it-works`, `/privacy`, `/your-pattern` and the
rest); on this branch all of them are server-rendered on demand. Nothing is
broken and nothing is slower per request, but a marketing site loses its
cacheable HTML. Putting the pages under an `app/[lang]/` segment would give the
locale back to the router and restore prerendering. That is a separate change,
and it moves every page file.

The research instrument did not move.
