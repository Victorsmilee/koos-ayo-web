### Analytics, and a split test that can be read two ways
Vercel Analytics, chosen because it adds **no cookie and no new company**:
Vercel already runs the site and is already named as a processor, so nothing
new has to reach the Article 30 record before a single event is sent.

**The survey is excluded entirely.** Its published notice says one strictly
necessary cookie and no analytics. The survey is being retired, but it is live
today, people answered it under that notice, and a published promise does not
lapse because a plan changed. The exclusion lives in a component rather than
the layout, because the root layout is a Server Component and cannot read the
pathname: the first attempt would have loaded analytics on the survey.

**Events are a closed list.** Every event is declared in `lib/events.ts`, takes
no caller-supplied payload beyond a variant letter and a question **number**,
and a test fails if any other file imports the vendor directly. A free
`track()` at a call site is one object spread away from sending an answer, and
nothing would fail: the data would simply arrive and stay there. Another test
fails if the events module so much as mentions an answer, a result or an email.

**The split test records its result in two places.** A Vercel event gives a
dashboard; the variant is also written onto the visitor's `quiz_responses` row,
so completion per variant is answerable in SQL. That second path exists because
custom events are a paid feature on some plans, and because a conversion rate
held only in a dashboard cannot be re-asked a question of later. "Did B bring
people who finished, or just people who started?" is a query, not an event
count.

Assignment happens once, in middleware, and sticks in a cookie for six months.
Re-rolling on each visit measures confusion rather than preference and puts one
person on both sides.

**The instrument and the consent screen are never varied**, and a test asserts
no experiment id sounds like it does. Testing a headline is marketing; testing
the wording of a consent screen is an experiment on whether people notice what
they are agreeing to.

Verified on real requests, not just in unit tests: the home page sets the
cookie, a second visit does not re-assign, `/whatdoyouthink` sets nothing, and
60 fresh visitors split 25 to 35.

The published notice gains a section describing all of it, including that the
furthest an event goes is a question number.

The instrument did not move.

