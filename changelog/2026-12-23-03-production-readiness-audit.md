### The survey is kept clean at every URL, and the notice names every cookie

From a full-stack audit, each defect reproduced before it was fixed.

**The research survey loaded analytics under a language prefix.**
`/en/whatdoyouthink` and the other prefixed paths served the instrument with
the Vercel Insights script and the split-test cookie, which the survey's
notice and a hard rule both forbid. Those paths now redirect to the bare
survey with nothing attached. The bare survey also received the split-test
cookie through background prefetches from its header links; the cookie is now
assigned only when a page is actually opened. Next.js strips its own prefetch
headers before middleware runs, so a check on those would have passed a unit
test and done nothing; a test now refuses that approach.

**The quiz cookie never came back.** It was scoped to `/your-pattern`, but the
quiz is only served at `/en/your-pattern` and the other language paths, so
the browser never sent it: every save made a new row and a refresh lost the
answers. It is scoped to the whole site now.

**The notice names every cookie and says the quiz is counted.** It said the
site had no cookie but the survey's, while it set three more, and that the
quiz page had no analytics, while it sends start and finish events. The quiz
promised "no tracking" in six languages; that clause is removed. The theme
toggle no longer throws where browser storage is blocked.

**A 320px phone can reach the menu again.** The language picker pushed the
menu button off the right edge, clipped rather than scrolled, so there was
no way to navigate. Below the small breakpoint the bar's picker is hidden;
the menu sheet already offers every language.

The research instrument did not move.
