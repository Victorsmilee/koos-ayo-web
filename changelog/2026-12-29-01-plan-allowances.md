### Each plan states its monthly AI allowance

Product Owner decision, 29 Dec 2026. Every AI feature is a paid model call,
so every plan now carries a number for each, reset on the first of every
month. "Fair use" with no number could not promise that a member who used
everything would still cost less than the plan brings in, and the yearly
plans in particular would not have.

| A month | Free | Plus | Soul |
|---|---|---|---|
| Reaction Interrupt | 2 | 10 | 15 |
| Before You Send | 2 | 20 | 25 |
| Assistant messages | 5 | 100 | 100 |
| Soul replies | 10, one conversation to try | 10, one conversation to try | 120 |

The pricing cards list these, read from `ALLOWANCES` in `src/lib/plans.ts`,
and the footnote no longer says "fair use". The home page's plan notes no
longer quote "5 AI uses" in any of the six languages. The app enforces the
same numbers on its server; this site only states them.

The instrument did not move.
