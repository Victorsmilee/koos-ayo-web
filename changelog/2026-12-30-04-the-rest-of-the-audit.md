### The rest of the platform audit: honest wording, one rate limit, dead code gone

The remaining items from the 30 Dec 2026 platform audit, on this site. The
instrument did not move.

- **The plan catalogue is the app's new wording, copied here** (F-22): Plus
  and Soul no longer list tools Free already has; they say how much more use
  and how many more Soul conversations each gives.
- **The site stopped saying the app does not exist** (F-09). The app is free
  to test during early access at app.koos-ayo.com, open to anyone, no card
  required: the terms page, the about page, the pricing preview, the home
  eyebrow, the products hub and its five translations, and the site-wide
  share preview all said otherwise, in different words. `check-claims.py`'s
  guard stays exactly as strict about what an AI feature is said to do; only
  the stale "nothing is built yet" framing was corrected.
- **The honest language disclosure on the pattern result now shows above
  both doors into the app, not only the bottom one** (F-31): the top
  "Create account" button had no disclosure next to it at all. The app's own
  localised `/safety` page gets the same pending-review notice the `/privacy`
  page already carried.
- **The follow-up email form had no limit at all** (F-32 / INF-36): a new
  in-memory, per-instance rate limit holds a hashed address only in server
  memory for ten minutes, writes nothing, and refuses a fourth save from the
  same address without telling the sender which it was.
- Weekly Dependabot updates for npm and GitHub Actions, as the app already has.
- Nine unused exports removed, found by a reachability sweep (F-54).
- The brand typography doc's "Page title" row named a size nothing on either
  site rendered; it now states the app's actual, documented 28px value (F-55).
- `npm audit` already reports zero vulnerabilities; nothing to fix (F-56).

Merge order: this one, on its own, after the app's matching pull request
(plan wording), because this PR's `plans.ts` quotes that one's exact text.
