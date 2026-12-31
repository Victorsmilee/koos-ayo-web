# Changelog

What changed on the marketing site and the research survey, and why. Newest
first.

No version numbers yet: nothing has been released. Dates are the only meaningful
marker until the survey goes live.

**Add an entry in the same pull request as the change.** A changelog written
afterwards is written from memory, and memory is what this file exists to
replace. Entries say what changed and why it mattered, not which files moved:
`git log` already has the files.

**Changes to `src/lib/questions.ts` get special care.** It reproduces
questionnaire v3 verbatim and is a measuring device: if a question, option or the
thank-you text ever changes, early and late respondents answered different
instruments and the two sets cannot be compared. Say explicitly in the entry
whether the instrument moved. So far it never has.

---

## 31 Dec 2026

### The theme toggle moved up beside the language selector on desktop

Product Owner feedback, 31 Dec 2026: on a desktop the theme toggle lived a row
down, beside the "Discover your pattern" button, while the language picker
sat on its own in the quiet row above, next to Log in and Create an account.
It now shares that quiet row with the language picker instead, so the two
"how this page looks" controls sit together. Nothing changes below the `lg`
breakpoint, where they were already adjacent.

The instrument did not move.

## 30 Dec 2026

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

### Log in and Create an account on every page, and honest counts

From the platform audit of 30 Dec 2026.

- **Both doors into the app are in the header, the phone menu and the
  footer.** They were only on product pages and at the end of the pattern
  check. The survey shows neither. The pattern check keeps its own links,
  because those carry the result into the account.
- **The language picker moved up beside them on a desktop.** At 1024px in
  Portuguese it covered the "More" menu.
- **The therapist forms say "Not sent yet. Open the email and press send."**
  They said "Interest noted" and counted a submission before anything was
  sent. The count now means the email was opened, and is named that way.
- **Leaving the pattern check part-way is counted**, as the privacy notice
  already described. The event existed and nothing raised it. It carries a
  question number and never an answer. An unused survey-link event is gone,
  and a test now requires a caller for every event.
- **An uptime check** asks three pages, across both sites, every 15 minutes. A
  failed run is emailed by GitHub.
- **A content security policy**, the same as the app's: three rules enforced,
  the rest report only.
- The typography guide no longer contradicts itself about serifs, and the
  known package advisories are cleared.

The instrument did not move. The privacy notice did not need to change.

### Create an account and Log in at the top of the pattern result

Someone finishing the pattern check had to scroll past the whole reflection to
find how to save it. The result now opens with the same two doors as the
bottom of the card, Create an account first and Log in beside it, carrying the
same pattern and plan into sign-up and opening the app's card on the matching
side. Someone the app sent here sees only Log in, as before. Product Owner,
30 Dec 2026.

Both labels were already translated in all six languages, so no new copy. The
instrument did not move.

### "Create an account" on the pattern result is a link, and opens the app on sign-up

Product Owner request. On the result of the pattern check, the sentence
"Create an account only if you want to keep this starting point" named the
step but was plain text, and every button sent people to the app's sign-in
card, which opened on "Welcome back". Someone new had to find the way to
create an account at the bottom of that card.

- **The words "Create an account" in that sentence are now a link**, in all
  six languages. The sentence itself is unchanged: the link is found inside
  each translation, and a test fails if a translation stops containing it.
- **Every link names which side of the app's card to open.** "Save my
  pattern in KooS", the new link and the safety-first "later" link open on
  "Create your account"; "Log in" opens on "Welcome back"; someone the app
  sent here, who already has an account, goes to "Log in". The product pages'
  "Sign up or log in" opens on sign-up, with Log in one tap away at the top
  of the app's card. `APP_MODE_*` in `nav.ts`.

The instrument did not move. The app half is in `koos-ayo`, which reads the
same `mode` values.

## 29 Dec 2026

### The plan card you click is the plan waiting after sign-up

Product Owner request, 29 Dec 2026. Every plan card on /pricing used to send
the same link to the pattern check, so which plan someone picked was lost
at the first click. Each card now sends its own plan and the monthly or
yearly choice. The pattern check holds it, through a language switch too,
and hands it to sign-up as the page to open afterwards: Plan & Billing in
the app, where the person confirms it with one button. Nothing is chosen or
charged for them. Free changes nothing, because every account starts there.

The middle dots in each card's list were too faint to read as bullets.
They are now a check in a filled purple circle, the same as in the app.

The instrument did not move. The pattern check's questions, options and
result copy are unchanged; only the sign-up link carries one more value.

### Founding prices on the Plus and Soul cards, and Soul marked most popular

Product Owner decision, 29 Dec 2026. The founding offer now covers Soul as
well as Plus: Plus is €4.99 a month instead of €7.99, Soul €8.99 instead of
€12.99, each for a founding member's first 90 days, then the plan's normal
monthly price. The first 100 members who join within 6 months of launch
share one pool of seats across both plans, not 100 each.

On `/pricing`, with Monthly selected, each card now shows the founding price
large with the normal price struck out beside it (read aloud as "normally
€7.99"), and the founding line sits under both paid cards. Yearly prices are
not discounted, so the Yearly view strikes nothing out. Soul carries a "Most
popular" badge and the highlight that used to sit on Plus.

Every number comes from `FOUNDING_OFFER` and `MOST_POPULAR_PLAN` in
`plans.ts`, changed in the same pass in the app's copy, where Plan & Billing
shows the same cards and Stripe gets a second founding coupon. The
instrument did not move.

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

## 28 Dec 2026

### Pricing shows Free, Plus and Soul, monthly or yearly

The pricing page now shows three plans in the order the Product Owner decided
on 28 Dec 2026: KooS Free, KooS Plus and KooS Soul. A Monthly/Yearly toggle
switches every paid price at once.

- KooS Free costs €0 with no card and no time limit. It includes the pattern
  check, 5 AI uses a month and one Soul conversation to try.
- KooS Plus costs €7.99 a month or €59.99 a year, and also includes a Soul
  conversation to try.
- KooS Soul costs €12.99 a month or €99.99 a year, and adds Soul's voice.

The founding offer is shown on the Plus card: €4.99 a month for the first
90 days, then €7.99, for the first 100 members who join within 6 months of
launch. The 90 days run from the day each member joins, so someone who joins
in month 6 still gets all of them. The offer cannot be claimed until the
launch date is decided.

Every price now comes from one file, `src/lib/plans.ts`. The pricing page and
the home page both read it, so the home page no longer says €59 while the
pricing page says €59.99. The signed-in app keeps a copy of that file for its
Plan & Billing page. The claims guard now reads the price list too, because
the pricing page shows its lines word for word.

The instrument did not move.

## 24 Dec 2026

### The home page split test no longer stores anything on your device

The `koos-exp` cookie is gone. It remembered which of two home page headlines
a visitor had seen, for six months, and it was not strictly necessary, so the
ePrivacy rule would have needed a consent banner in front of it. The Product
Owner chose on 24 December to keep the experiment and drop the cookie instead.

The home page now picks a headline each time it opens, and the quiz link
carries the letter for it (`?v=a` or `?v=b`). The quiz keeps the letter in
memory for that visit and saves it with the answers, so completion can still
be compared per headline. A returning visitor may see the other headline, which
means the test compares page views rather than people; that cost was accepted.
A browser still holding the old cookie has it removed on its next visit.

Two things this fixed along the way. The quiz reported every start as
headline "a", so the dashboard could never have compared the two. And the
quiz never sent the letter with its saves, so the column meant to hold it in
the database was always empty.

The privacy notice says all of this, and the Article 30 record in the private
repository moved first (`ropa-product.md` v1.14). The research instrument did
not move.

## 23 Dec 2026

### The site tells browsers which features it never uses

Every response now carries a Permissions-Policy that switches off the camera,
the microphone, location, USB devices and topics. Nothing on the site uses
any of them, so a script injected into a page cannot ask for them either. The
app gets the same header and keeps the microphone for its voice input.

The research instrument did not move.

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

### A written record of what is actually built

There was no single place that said what this repository does. The
CLAUDE.md files say how to work and what must never happen; the brief says
what the product is for; neither says what exists today.

`docs/requirements.md` now does, one line per requirement, each traceable to
code, a test or a decision. It was read from the repository rather than
typed from memory: the route list, the test list and the migration list are
what is actually on disk.

It is honest about what is not done. Eight rows are marked **Not met**,
including the default title and manifest still carrying the old home-page
line, the stale "Why there is no serif" section in the typography guide left
over from dropping Lora, page titles not yet moved to 28px here as they have
been in the app, the 28 Oct production test rows still to be deleted, and
the three processor DPAs still at [TEAM TO CONFIRM].

One row is marked **Closed** rather than done: the instrument cannot be
reworded, because the collection window shut on 23 Oct 2026.

The private repository gets its own, covering the app.

### The icon is the two O's, and it is the same icon in both places

The favicon drew the two circles and then masked a vertical slot out of the
middle of them, which erased the overlap. The overlap is the whole idea of
the mark: koos means together, and the lens is the space the two O's share.
The icon was showing the one part of the logo that carries no meaning.

It now draws the interlocking rings and the rose lens, taken from the
wordmark's own geometry rather than redrawn by eye, so the logo and the icon
cannot come apart. A test compares the ratios and fails if the component
moves without the icon being rescaled.

The two repositories had also drifted apart: this one was purple, the app's
copy had become teal, so the two halves of one product showed two different
favicons. They are byte-identical now, and a test in each pins the colours.

`apple-icon.png` is the same mark at 180px on the brand background, in light
colours only, because iOS masks the touch icon to a rounded square, ignores
transparency, and will not switch it by colour scheme.

## 22 Dec 2026

### The brand grows a colour for destroying things

Everything interactive in KooS is one purple, deliberately. The account
deletion control was that same purple, which made **Erase all relationship
data** look exactly like **Save**. That is the one button where reading it
wrong cannot be undone.

`danger` is now a token, in both repositories, for destructive controls and
the text that warns about them. It is not an attention colour and not a
form-validation colour. `rose` still cannot be a control: that rule is
unchanged and its test still enforces it.

All four values clear WCAG AA in light and dark, and `scripts/contrast.py`
holds `danger` to text contrast on every surface it meets rather than the 3:1
a control without a label would need. Seventy pairs now pass instead of
fifty-eight.

### The quiz asks what you do, not what you are like

The twelve behavioural scenarios behind `/your-pattern` are now the quiz, not a
second instrument sitting beside it. Five self-report questions have been
retired, the pattern and the recommendation are derived from how the scenarios
were answered, and the version has moved to `quiz-v2` so a stored row says
which instrument produced it.

Someone single or separated answers the same seventeen questions as everyone
else, with three of them and three scenarios reworded, rather than a shorter
parallel quiz of their own. The promise is unchanged and is still tested: no
question, help line or option on that path assumes a partner.

Three things were wrong in the merge and are worth naming, because each would
have been invisible on screen. The safety detector read three retired questions
and would have gone on compiling and returning "no concern" for everybody, so
the Wellbeing and Boundaries Check would have quietly stopped appearing and the
page would have coached someone to soften their messages instead. The
recommendation compared only the partnered wording of its two override
questions, so the Relationship Playbook was unreachable for anyone single. And
the twelve scenarios were rendering in English in every language, because the
screen looked their copy up in the dictionary that does not hold it, while all
six translations sat in the one that does.

One gap stays open and is not guessed at: where a solo visitor's option had to
be reworded away from "we", the rewording wins over the translation, so that
single option reads in English in the five other languages. A wrong sentence
about a partner somebody does not have is worse than an untranslated one, but
it needs a native speaker rather than a fix from here.

## 19 Dec 2026

### Two photographs no longer pile on top of each other on a phone
The pair of photographs under the "what KooS is / what KooS is not" table on
the home page sat in `grid gap-6 sm:grid-cols-2`. Two columns start at 640px,
so on every phone the pair collapsed into one column and the two images sat
one directly above the other, 24px apart, with not a word of copy between
them. Two faces, then two more faces, and nothing to say why either was there.

They are now `grid-cols-2` at every width, side by side on a phone exactly as
on a desktop. At 390px each image is 173px wide and 115px tall, which still
reads: both faces are legible and the pair still works as a pair. The `sizes`
hint went with it, from `(max-width: 640px) 100vw` to `50vw`, because the
images are now half-width on a phone and the old hint had the browser fetch
roughly twice the pixels it needed.

**This was the only pile on the site.** Every route was walked at 390px and at
1440px and the images compared in document order: this one grid was the single
place where two images met with no copy between them. It is also the only grid
in `src/app` that holds more than one `<Figure>`.

A new case in `e2e/copy-audit.spec.ts` keeps it that way on every page rather
than only on this one. It walks each route and fails when one image is
followed by another, but it measures boxes instead of reading markup order,
because adjacency is not the fault: side by side is a perfectly good way to
show a pair, and that is what this same markup does on a wide screen. It fails
only when the second image begins below the bottom of the first and the two
share horizontal space, which is what a pile is to somebody scrolling.

The first version of that test read DOM order alone and failed the desktop
layout too, which would have made the fixed page red. Running it caught that
before it was committed. With the fix in place both projects pass; with the
grid put back, the phone fails and the desktop passes, and the message names
the route.

No copy changed. The instrument did not move.

## 15 Dec 2026

### The home hero leads with the outcome, not with what the product avoids

The hero said "Your partner does not need to join." twice. The English split
test gave each headline arm its own lead, both of them opened with that
sentence, and the page then printed it a third time as a standalone paragraph
underneath. English also read a different lead from the other five languages,
because only English had those per-arm leads.

Two things changed. The per-arm leads are gone, so the split test now varies
only the headline it names and every language reads one lead from the
dictionary. And the standalone paragraph is gone with them, because the
reassurance belongs at the end of the lead rather than as the last thing a
visitor reads in the hero.

**The copy is the Product Owner's, 15 Dec 2026.** The H1 is "Understand your
relationship patterns. Change how you respond." The lead opens on the thing
someone arrives with, the same argument happening again, and the meta title
and description name recurring conflict, communication patterns and the
two-minute quiz, which is what somebody actually types into a search box.
All five translations moved with it.

**Two things are not verbatim, both because a guard says so.** The supplied
lead said "KooS helps you recognise your communication patterns"; it ships as
"KooS is being built to help you", because `scripts/check-claims.py` fails
the build on KooS as the subject of a present-tense capability and the
eyebrow directly above the sentence still says "In development", so the page
would have contradicted itself in two adjacent lines. The supplied title
separated its two halves with an en dash; `tests/instrument.test.ts` fails
the build on an em or en dash anywhere in `src`, so it ships with the middle
dot the site already uses in its title template and its eyebrows. Nothing
else about either moved.

**The structured data was saying something else.** `homePageSchema` carried
its own hardcoded English `name` and `description`, so rewriting the visible
title and description would have left the page telling a reader one thing and
a crawler another, in all six languages at once. Both now come from the same
dictionary entry the `<title>` does, which also localises them for the first
time. The file's own header already claimed every value was derived from one
source of truth; these two were the exception.

Three tests. One fails if the standalone line comes back, in the page or in
any of the six dictionaries. One fails if the English headline in `page.tsx`
and `heroTitleA` in the dictionary drift apart, which nothing caught before
and which would have left English reading a different headline from every
other language. One fails if the WebPage JSON-LD stops matching the title and
description a reader sees.

### The safety question gets its own line, and selects get their own arrow
Two layout defects, both found by rendering the pages at 390px and 1366px
rather than by reading them.

**The quick safety check was a side-by-side row.** Its two answer buttons were
`shrink-0`, so inside the 576px result column they took the width and left the
question about 100px to wrap in: seven lines of text next to a dead block of
whitespace, with the buttons floated against it. The question now sits above
its answers at every width, and the answers fill the width on a phone. The
panel is 264px tall on desktop before and 161px after, measured in Chromium.

**A native `<select>` draws its arrow inside its own content box.** With
symmetric padding the longest option label runs underneath it, so on `/safety`
at 390px "International directory (Find A Helpline)" read as "International
directory (Find A Helpli". Both selects here now turn the native arrow off and
reserve a lane for the chevron the language switcher already draws, so no
label collides with it and the control matches everything else on the page.

`tests/control-alignment.test.ts` fails the build on either regression: it
scans every `<select>` in `src/` for the reserved lane, and asserts the safety
question is not back in a `justify-between` row with its answers. A transparent
select laid over a drawn control is exempt, because it has no arrow to hit.

The same two fixes land in `apps/app` in the private repository, which carries
its own copies of the brand components and three more selects of its own.

### The result is read through two lenses
`/your-pattern` used to be one long column. On a 390px phone it ran 1880px,
two and a quarter screens, and the account handoff sat at the bottom of all of
it. It is now read through two tabs: what your pattern is, and what helps.

**Decided by the Product Owner on 15 Dec 2026, against a recommendation for
the single column.** The measurement that recommendation rested on is worth
keeping, because it is the cost being accepted: tabs take the first pane to
1510px and the second to 974px, so they save about a third of one screen and
put half the result behind a tap, on a page most people read once. There are
no analytics on it and there will not be, so nobody will ever learn how often
the second tab went unopened.

Three rules make that safe, and `tests/result-tabs.test.ts` fails the build if
any of them is broken:

- **Safety resources are never behind a tab.** The safety panel moved above the
  tab bar, outside both panes, and the test asserts there is exactly one of it.
  In safety-first mode the tabs are not rendered at all, because the pane that
  would be hidden is the one holding the resources.
- **The first pane does not dead-end.** It closes with a handover button into
  the second, and the second tab carries an unread marker until it is opened.
  The marker is `aria-hidden`, because a coloured dot is not something a screen
  reader can relay; `aria-selected` is what actually carries the state.
- **The account handoff lives in the second pane**, after the recommendation.
  Nobody is asked to create an account before seeing what it would give them.

The segmented control is outlined with `control-line`, not `line`. The first
version used the decorative hairline, which is 1.22:1 against the page: the
control had no visible edge, and it looked fine on screen, which is exactly why
`globals.css` says in as many words not to merge the two.

The six dictionaries gain four strings for the tab labels and the handover.
The five non-English versions were written without a native speaker and need a
check, Yoruba most of all. They are interface labels rather than instrument
wording, so correcting them later costs nothing.

This also brings the canonical pattern instrument here from `apps/app`, made
import free so the two copies can be compared byte for byte. Nothing reads it
yet. The question list itself does not change in this entry: merging the two
instruments is the next pull request, and it is the one that moves the quiz
version.

### The quiz table granted nobody
Every quiz save has failed since the quiz shipped, in both schemas, and nothing
showed it. `0002_quiz.sql` created `quiz_responses`, switched row-level
security on and revoked `anon` and `authenticated`, but never granted
`service_role`, the only role that writes it. Every other written table in
either repository grants its writer; `0001_research.sql` even carries the
comment explaining why a schema outside `public` has to say so out loud.

A grant and a policy answer different questions, and the grant is asked first.
Row-level security decides which rows a role may see once it is allowed near a
table; the grant decides whether it is allowed near the table at all.
`service_role` bypasses RLS, so the policies were never what stopped it.
PostgREST returns `42501` for both, which is why it read as an RLS problem: an
RLS denial says `new row violates row-level security policy`, a missing grant
says `permission denied for table`, and only the wording tells them apart.

The trailer on `0003_quiz_variant.sql` reads "No new policy and no new grant".
That was true, and it is how the gap survived a second pass over the same
table: no new grant was needed, because the first one never existed.

`0004_quiz_grants.sql` grants `service_role` and nothing else, and restates the
revoke so the file cannot be read as loosening anything. Applying it twice
changes nothing the second time.

**Why nothing caught it.** `quiz_responses` was the one KooS table no CI
anywhere applied. The private repository runs a real Postgres against the
tables it owns; this table is created here, and this repository had no database
job at all. So `migration against real postgres` is new: it builds the three
Supabase roles with BYPASSRLS on `service_role`, applies every migration here
twice, and then asserts what a visitor could never reveal, that
`service_role` can actually write a row in both schemas while `anon` and
`authenticated` are still refused. Removed `0004_quiz_grants.sql` and that step
reports `permission denied for table quiz_responses`; restored, it passes.
Verified locally against PostgreSQL 16.15 before the job was written.

A failed save stays silent for the visitor, which is the right behaviour and
was also the reason this ran for weeks: the result page reads state the browser
already holds, so it renders whether or not the row was kept. The e2e suite
asserts what someone sees, and what someone saw was correct. The instrument did
not move.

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

## 14 Dec 2026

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

## 13 Dec 2026

### Six-language multilingual marketing site, pattern check localisation, and language-aware app handoff

Rolled out the multilingual, localisation, and internationalisation layer across the public KooS marketing website in six languages (English, Spanish, Portuguese, Estonian, Italian, and Yoruba).

- Added explicit language-prefixed routing (`/en`, `/es`, `/pt`, `/et`, `/it`, `/yo`) via the root `middleware.ts` with symmetric `hreflang` alternates, `x-default` pointing to `/en`, multilingual XML sitemap entries, and permanent HTTP 308 redirects for `/safty` and `/<lang>/safty`, while keeping `/whatdoyouthink` untouched and unprefixed.
- Built six-language dictionaries and fallbacks for navigation, homepage, product catalog, country-agnostic safety directory, pattern check, pattern mirror results, safety panel, and guided reflection exercises, including full UTF-8 NFC Yoruba diacritics and `latin-ext` webfont coverage.
- Added flag-free language selectors across header, mobile menu, quiz bar, and footer, plus a non-intrusive browser-language suggestion banner that never forces redirects.
- Preserved canonical quiz question IDs, option values, scoring, distress routing, and anonymous persistence across all languages, with lossless mid-quiz language switching via `sessionStorage` draft snapshots (excluding the unstored client-side safety check).
- Added honest Tier 1 coaching-language disclosures before sign-up on non-English editions and appended `?lang=<code>` (and `?quiz=<uuid>&lang=<code>`) to all outbound `app.koos-ayo.com/signin` links.

The research instrument did not move, and `/whatdoyouthink` is untouched: it
stays unprefixed, out of the locale matcher and out of variant assignment, and
the survey is served in English only.

## 12 Dec 2026

### SEO-safe dropdown navigation, dedicated product experience pages, and /safty redirect

Reorganised the top navigation bar into calm, crawler-friendly dropdowns and added dedicated pages for each planned KooS product experience.

- Updated the header to six clear slots (`Home`, `Products`, `How it works`, `Guides`, `About`, `More`) while rendering every dropdown link directly in the initial server-rendered HTML so search and AI crawlers index every URL without clicking.
- Created `/products` and seven statically generated `/products/[slug]` pages (`Reaction Interrupt`, `Before You Send`, `Two Truths`, `Challenge Me`, `Speak with Soul`, `Outcome Feedback`, `Relationship Playbook`), each with plain conditional explanations, real-moment examples, clear boundaries, Schema.org JSON-LD, and CTAs to `Discover your pattern` and KooS sign-up.
- Surfaced `Safety and support` directly inside the `More` header dropdown and added a permanent HTTP 308 redirect from `/safty` to `/safety`.
- Added `/products` and all seven product pages to `/sitemap.xml`, `llms.txt`, and `llms-full.txt`.

The research instrument did not move.

### Unified quiz upgrade with Pattern Mirror, safety-aware routing, and guided first reflection

Upgraded `/your-pattern` so visitors receive an answer-grounded reflection, a safety check, and an interactive coaching exercise before ever being asked to create an account.

- Enabled choose-up-to-two selection on reaction and trigger questions (plus solo recurring themes) and synthesized co-occurring tendencies side by side in the Pattern Mirror without forcing an artificial rank.
- Rewrote Partnered Q10 around individual agency ("What do you already do that helps you handle difficult moments?") with five balanced options including "Not sure right now".
- Added three-tier safety-aware routing (Standard, High-Distress Wellbeing Check, and explicit Boundary and Safety First mode) backed by a strictly unstored client-side safety check that suppresses message-softening exercises when safety concerns are raised.
- Built a strictly local, client-side first reflection exercise ("Before You Respond" for partnered visitors and "Past Pattern Reflection" for singles and separated visitors) adapting across all four Q12 coaching styles.
- Placed a natural, dismissible account handoff ("Save my pattern" / "Save my reflection") after the interactive exercise while keeping `?quiz=<uuid>` and `?from=app` handoffs intact.

The research instrument did not move. The pattern check at `/your-pattern` is
not the instrument: it is onboarding copy, and `tests/quiz.test.ts` still proves
it never asks about faith or religion.

### Wave 1 and Wave 2: homepage positioning, quiz result upgrades, guides hub, safety, pricing, and therapists preview

Upgraded the public website across positioning, reflection quality, trust pages, problem-led SEO content, and privacy-first funnel measurement:

- **Homepage (`/`) and How It Works (`/how-it-works`)**: Led with the outcome headline ("Understand your patterns. Change how you respond.") paired with the "Your partner does not need to join." sub-line while keeping "Learn how your relationship actually works" as a supporting headline; added the plain-language 4-step walkthrough on `/` and 5-step flow on `/how-it-works`, interactive concept previews for Challenge Me, Two Truths, and Speak with Soul, a side-by-side "What KooS is / What KooS is not" table, a prominent Trust and Privacy band above the footer, and expanded FAQs including Playbook memory and edit/delete controls.
- **Your Pattern quiz (`/your-pattern`)**: Upgraded the non-diagnostic result page with Primary Pattern + Secondary Tendency, "Why you got this result" tied directly to selected options, a non-diagnostic transparency note, four structured blocks (What it looks like, What usually triggers it, How it affects conversations, One practical adjustment to try this week), 1-click accuracy micro-feedback (Yes / Partly / Not really), and an always-reachable `/safety` link while preserving the `?quiz=<uuid>` handoff and solo/partnered branching.
- **Trust, safety, pricing, and therapist preview pages**: Added `/safety` (immediate free international crisis helplines), `/pricing` (transparent early-access pricing preview, free to test with no card required, approved by Product Owner decision on 12 Dec 2026 and documented in `CLAUDE.md`), `/therapists` (Coming Soon Certified Therapist Directory with two privacy-first interest forms), and a clear Research vs. Private KooS Account comparison on `/research`.
- **Problem-led Content Hub (`/guides` and `/guides/[slug]`)**: Shipped a reusable article template (unboxed reading time metadata, mid-article and end-of-article `/your-pattern` callouts, share card, related guides, safety callouts, and `Article` + `BreadcrumbList` JSON-LD) along with five starter guides covering repeating arguments, shutting down, defensiveness, expressing needs calmly, and reconnecting after an argument.
- **Technical SEO and privacy-first analytics**: Updated `src/lib/schema.ts`, `src/app/sitemap.ts`, `public/llms.txt`, `public/llms-full.txt`, and `src/lib/events.ts` (closed event list with zero reflection text or answers).

The instrument did not move.

## 11 Dec 2026

### The wordmark keeps its joy rays on a phone, and a desktop-to-mobile parity sweep
The halo of six rays around the O of AYO is the *ayo*, joy, half of the name.
It was hidden on every phone, so half the meaning of the wordmark was desktop
only. The ray group carried `hidden sm:inline`.

The intent was a real brand rule: `docs/brand/foundations/usage.md` drops the
rays below a wordmark **120px wide**, because fine strokes close up at small
sizes. The implementation used the wrong variable. A viewport breakpoint says
nothing about how wide the mark is drawn, and the mark is not drawn smaller on
a phone: measured on 11 Dec 2026, the header wordmark is **124px wide at 390px
and at 1440px**, and the footer wordmark 132px at both. Every call site passes
a width of 124px to 136px. Nothing was ever under the minimum, so nothing
should ever have lost its rays.

The class is gone. `tests/wordmark.test.ts` now fails on any `hidden` or
breakpoint class on the halo group, and a new case in `e2e/ui.spec.ts` asserts
the six ray paths are present and have a non-zero box, which runs in the phone
project as well as the desktop one. Reverting the component fails the phone
case and passes the desktop one, which is the shape the bug had. The brand
guide has been corrected to say the threshold is rendered width, not viewport
width, because it was describing behaviour the code did not implement.

**The rest of the sweep: no other difference.** Every public route was loaded
at 390px and at 1440px and compared on visible text, headings, image alt text
and count, navigation targets, and whether each image actually decoded.

- **Text is identical on all eleven routes.** Nothing is written for one
  screen and withheld from the other.
- **Navigation matches everywhere.** The phone menu holds the same six targets
  as the desktop bar. `/your-pattern` has no nav on either, as intended.
- **Every photograph loads at both sizes.** Two earlier readings of broken
  images were the audit's own fault: scrolling the page quickly and returning
  to the top defeats lazy loading, so requests were never made. At human
  scroll speed all fifteen decode on both viewports.

Two things stay deliberately different, and both are the standard responsive
affordance rather than missing content: the navigation bar becomes a menu
button below `lg`, and the header's quiz button is hidden below `sm`, where
the menu carries it instead.

No copy changed. The instrument did not move.

### Closing the dead space, and fixing the reading order on a phone
Two complaints, one cause each. Both were measured before and after rather
than eyeballed.

**The dead space.** `Section` carried `py-14 sm:py-20 lg:py-28`, and padding
does not collapse between siblings, so every boundary on the site was the sum
of two: **224px on desktop**, 112px on a phone. On a 900px viewport that is a
quarter of the screen of nothing, repeated seven times down the home page. It
is now `py-11 sm:py-14 lg:py-[4.5rem]`, which makes the boundary 144px and 88px.
`PageIntro` and the home hero carried their own larger overrides and were
brought to the same rhythm, so the first gap on a page is no longer the
biggest one on it.

Measured, desktop: home 6387px to 5772px, our story 7539px to 6915px, about
4214px to 3835px. Nothing was removed to get there.

**The reading order.** Five sections put the photograph before its own
heading. The desktop alternation was built by writing the figure first and
pushing it right with `lg:order-last`, and that class does nothing below
1024px. So on a phone the image appeared above the heading it belonged to,
landing directly under the previous section's image with only a hairline
between them. Two photographs back to back, then a heading. That is what
"the pictures align after another" was.

The grid is now a `Split` component and the text is always first in the
source, which on a single column is the reading order. Fifteen hand-rolled
copies of `grid items-center gap-12 lg:grid-cols-12 lg:gap-16` became one
call site each, and the phone gap inside a split came down from 48px to 32px.
Nothing can reintroduce the bug at a call site, because there is no longer an
order class at a call site to get wrong.

Every split on this site is text left, photograph right from `lg` up, so
`Split` takes no side prop. The component comment says to add one there
rather than reach for an order class, since that is the thing that broke.

**Not done: the length of the phone page.** Home is still 9215px on a 390px
screen, against 5772px on desktop. The difference is almost entirely the
fifteen 3:2 photographs, which sit beside the text on desktop and below it on
a phone, roughly 260px each. Closing the dead space took 232px off it. Going
materially shorter means fewer photographs or a shallower crop on small
screens, and both are art direction rather than a spacing defect, so they are
the Product Owner's call and are left alone here.

No copy changed. The instrument did not move.

### Our story closes in the Product Owner's own words
`/our-story` ended on the thinking behind KooS, which is a product sentence. It
now ends on a personal one instead: not perfect, still learning, in a much
better place because the two of them became more intentional about how they
build communication in their marriage, and more room to grow with KooS.

It is the right note to end on because it claims improvement without claiming
arrival. That is both the honest version and the only one the voice rules
allow: nothing on the page says KooS repaired this marriage, and this paragraph
does not either.

Two words of the supplied text were changed and nothing else. `KooS-Ayo` became
`KooS`, because exactly two spellings exist and `e2e/copy-audit.spec.ts` fails
the build on any third; the wordmark `KOOS-AYO` is for the logo and `KooS` is
for running copy. "how we build our communication in marriage" became "how we
build communication in our marriage", for grammar.

The instrument did not move.

### The joy rays turn
The six rays around the O of AYO now rotate, one revolution a minute. *ayo* is
joy, and they are the only part of the lockup that can show it: the O is a
circle, so rotating the O itself is invisible.

It is a CSS transform on the ray group, not a change to the drawing, so the
outlined asset and `scripts/outline-wordmark.py` still match the component
coordinate for coordinate and the tests that compare them are untouched. The
rotation is about the O's centre in user units, which needs `transform-box:
view-box`; `fill-box` would turn the rays about their own bounding box, which
is not the same point, and the halo would wobble off axis.

Under `prefers-reduced-motion` it stops. The blanket rule in `globals.css`
sets every animation to `0.01ms`, and for an endless one that does not stop it,
it completes every frame and lands on an arbitrary angle, which flickers. An
infinite animation has to be turned off. A test asserts that, and asserts the
rotation centre, because both were wrong before they were right.

### Our story, and the mission said out loud on About
KooS read like an app somebody decided to build. It is not: it came out of more
than ten years of marriage, a pattern that kept repeating, and a deliberate
attempt to handle difficult moments differently before any of it was software.
`/our-story` says that, and it is the strongest claim on this site that needs no
feature behind it.

The page is written at the level of a pattern rather than an incident. One real
anecdote is included because the Product Owner told it himself: the November
they married, an argument meant they missed the crossover service, and neither
of them can now remember what it was about. Everything else is in a "one of us
said / the other heard" shape, six pairs of it, because a pattern is
recognisable without being a disclosure and inventing an argument inside
someone's marriage is not ours to do. Nobody on that page is the problem and
nobody is the fixer: both became defensive, both had individual work to do, and
the symmetry is the point.

Nothing on it says KooS repaired this marriage. It did not exist yet.

About gained two blocks and lost nothing. "Why we started" keeps every sentence
it had and gains one paragraph linking to the story. A new mission section says
what the two of us are actually trying to do, and says plainly that it covers
people who are not in a relationship right now, which the solo path through the
quiz has quietly served since 10 Dec without the site admitting it. The naming
block now gives the etymology: `koos` is Estonian for together, `ayo` is Yoruba
for joy. The wordmark spelling rule meant writing them in lower case, which
`tests/naming.test.ts` enforces and which is the better typography anyway.

**Not built: a form for other people to publish their stories.** It was asked
for and it is deliberately absent. A public submission of someone's
relationship history is a new processing activity, it will frequently carry
special category data, and it is never only about the person submitting it:
their partner is identifiable and has consented to nothing. It needs an Article
30 entry, a section in the published notice, a fresh DPIA screening (INF-91), a
moderation and takedown process and a lawful basis, and the record lands before
the feature. Until then the page asks people to write to the contact address,
and says on the page why it is an email rather than a form.

The mission wording is `[PROPOSED]`, marked as such in the component, until it
is recorded in the decision log in the private repository.

The instrument did not move.

The timeline is stated rather than left to be inferred. Documenting began in a
journal in the spring of 2026 and moved to notes on a laptop; the product brief
was written later, and rewritten several times, out of those notes. Saying so
removes an apparent contradiction with the brief's own date of 24 Sep 2026,
and the real order is the stronger claim anyway: the notes came first and the
product came out of them.

### The quiz stops asking returning people to sign up twice
Someone who already has an account, sent to the quiz from inside the app, read
"Create an account and start here" at the end of it. The site cannot tell who
is signed in: `app.koos-ayo.com` is a different origin, so it cannot read the
app's session cookie, which is the same reason the claim token already travels
in the URL. Building a cross-site identity signal on a public marketing page to
find out would be a new processing activity and is not worth the wording.

So the app says so in the link instead. It adds `from=app`, and with it the
primary call to action reads "Connect this to your account". Everyone else now
gets a quiet second line, "Already have an account? Log in", because the hint
only exists when the app had a chance to add it: a person arriving from an
email, a search result or a shared link has an account nothing knows about. The
hint can only soften the ask, never add one, and forging it changes a label and
still lands on the sign-in page, which is the one place that can actually tell
who you are. The app origin now comes from `APP_SIGNIN` rather than being
written out twice in the component.

## 10 Dec 2026

### The function region is in git now, and a test holds it there
Four pages tell a respondent the code handling their answers runs in Frankfurt,
and `docs/gdpr/ropa.md` in the private repository says the same. The only thing
making that true was a dropdown in the Vercel dashboard: nothing in the
repository recorded it, and nothing would have failed if it changed. `vercel.json`
now pins `fra1` and `tests/hosting.test.ts` ties the pin to the copy, so moving
the region turns the published notice into a false claim and the build goes red
rather than the notice going quietly wrong. The suite was run against a pin
moved to `iad1` and against two regions at once, and failed both times. Note
that the region binds at deploy time, so a green suite says the repository is
right, not that production has caught up. The test holds the pin and the copy together without locking the city in:
naming no city passes, because whether the notice should name one at all is
a question for qualified review, and naming the wrong city fails.

### One branch in flight means across both repositories
The rule said "nothing else merges to `main`", which reads as this repository's
`main` alone. That is not what it has to mean. Several files are deliberately
duplicated between here and the private repository, each copy naming the other,
and a duplicated file with two writers is the one shape a serialised branch
cannot fix, because a branch is per repository. The private repository's
`CLAUDE.md` states the rule across the pair, so this one now says the same
thing instead of quietly permitting more.

### The changelog stopped colliding, and the build loop got gates
Every changelog entry went under today's date heading in one file, so every
branch inserted text at the same line of the same file. Two branches open on
one day conflicted, every time, with no exceptions: four of them on 10 Dec
alone, and `CLAUDE.md` already named `CHANGELOG.md` as the usual offender
without drawing the conclusion. The conflicts were never about content. They
were about the shape of the file.

Entries are now one file each, at `changelog/YYYY-MM-DD-NN-slug.md`, and
`CHANGELOG.md` is generated from them by `scripts/build-changelog.py`. Two
branches touch two different paths and git has nothing to reconcile. All 51
existing entries were split out mechanically and the result was differenced
against the original: the content is identical, three blank lines were added
where entries used to run together. `npm run changelog:check` is in `verify`
and in CI, so the generated file cannot go stale, which was checked by adding a
stray line and watching it go red.

`CLAUDE.md` gains a section on who writes and who reviews. Google AI Studio is
the only thing that commits to a feature branch; Claude reviews it and does not
push to it. The important part is the distinction the plan it came from did not
draw: **a single writing tool buys serialisation, not correctness.** It stops
two tools editing the same line and finds no bugs at all.

So the correctness comes from gates, and they are named. A review arrives with
evidence, which means a failing test, a diff or a measurement rather than an
opinion, and the reviewer therefore runs the code instead of only reading it.
Reading `scripts/outline-wordmark.py` shows a plausible loop over glyph widths;
the missing kerning only appears when you run it and difference the output.
Findings that block a merge are listed rather than left to judgement, and they
are this repository's existing hard rules. Review goes two passes and then
becomes a Product Owner decision. One feature branch is in flight at a time,
which is the expensive rule and is written down as expensive. Somebody opens
the page on production after merging, because on 10 Dec a merged commit
silently reverted a photograph block that an earlier pull request had added,
both were green, and the page was wrong for a day.

`docs/workflow/ai-studio-and-claude.md` carries the loop with the prompts to
paste at each step, and separates what is portable to another project from what
is ours.

The instrument did not move.

### The AYO gap closed, and the photograph width rule says why
`AY` and the final `O` were 5.00 units apart in a 270-unit wordmark, while the
gap between the second `O` and the `S` of KOOS is 2.60. The gap inside the word
was as wide as the air around the separating dash, so `AYO` read as two things
rather than one. Measured in the browser against the real Inter Bold metrics
rather than guessed.

Matching the `O` to `S` gap was not enough, and the reason is the `Y`. A round
letter beside a diagonal one needs less air than beside a flat-sided one,
because the diagonal falls away from the curve and leaves a channel the metrics
do not see. The mark already has that joint once, where the `K` meets the first
`O` at -1.28, so the two were made to agree rather than invented: the AYO circle
and its six rays moved 7.4 units left and the gap is now -1.51. The viewBox
narrowed from 270 to 263 so the space did not simply move to the right-hand
side and leave the mark off centre where it is centred.
`docs/brand/logo/07-wordmark-koos-ayo-joy.svg` carries the identical geometry
and moved with it.

Both `.outlined.svg` variants were re-exported, and doing it uncovered why they
had never been right. `scripts/outline-wordmark.py` advanced the pen by each
glyph's own width and ignored the font's kerning, and Inter Bold kerns A
against Y by -161 units, which is the one pair this wordmark is built on. Every
outlined file the script had ever produced drew the Y about 3.5px right of
where the browser draws it: the letters were correct, the spacing was not, and
nobody could see it because those files are only opened off this repository.
The script now reads GPOS pair adjustments, unwrapping the extension lookups
Inter uses, and refuses to run against a font reporting no kerning at all. The
re-exported wordmark now renders pixel-identical to the live component with
Inter deliberately unavailable, checked by rendering both and differencing them:
39 pixels of 237,120 differ, all of it antialiasing on curves.

`tests/wordmark.test.ts` is new and fails the build if an outlined file and the
component disagree on the viewBox, the circles or the six joy rays. The outlined
files sat on stale geometry through two wordmark changes and nothing noticed,
which is the kind of silence a guard exists to end.

`public/photos/README.md` gained a rule for how wide a photograph has to be: at
least twice the widest slot it is rendered in, and nothing more. It had carried
"1600px wide" for a month as a bare number with no reason attached, which is how
it came to be treated as optional, and 1600 is the right answer only for the
full-bleed hero. `pause.jpg`, `reconnection.jpg` and `reflection.jpg` are
1264 x 848 and sit in 620px columns, which needs 1240px, so they clear the bar.
Writing the reason down turns that from an undocumented deviation into a
decision, and tells the next person what to do when a photograph moves into a
wider slot.

The instrument did not move.

### The quiz stopped promising a number, and grew four questions
The copy said "eight questions" in seven places. It stopped being true the day
the solo path was added: someone who answers "Single at the moment" is asked
eight questions and someone dating is now asked twelve, so no single number
describes a quiz that branches. It was also the one promise on the page a
visitor could catch us breaking inside ninety seconds. Every count is gone from
the home page, the `/your-pattern` metadata, the consent screen, the privacy
notice and the structured data, replaced by the time it takes, which is true on
both paths and is what someone actually wants to know. The progress indicator
inside the quiz stays, because "3 of 8" is counted from the path the visitor is
on and cannot be wrong.

`tests/homepage.test.ts` now fails the build if any of those five files states a
count again, in words or digits, or interpolates `TOTAL_QUESTIONS` into copy.

The partnered path went from eight questions to twelve and the solo path from
five to eight, each new question held to the same test as the original eight:
it has to change what KooS does on someone's first day. `trigger` and `timing`
say where to put Reaction Interrupt, which is useless if it fires at the wrong
moment, because "late at night" and "over text" are different products.
`repair` is the strongest single signal in the set, since how a disagreement
ends predicts more than how loud it got, and "it is never mentioned again" now
routes to Two Truths ahead of the reaction rule. `strength` earns its place
differently: twelve screens of what is wrong is a bad first experience of a
product about togetherness, and the answer gives the result screen something
true to build on. The solo path takes the same three in the past tense and
stays the shorter one, because padding it to match would be asking for our
benefit rather than the visitor's.

Every new answer routes. `resultPath` was extended rather than left to ignore
them, and the existing guard that every branch matches a real option text still
passes. The solo path still ends on "Prepare myself for a healthier future
relationship", which a test asserts.

The instrument did not move. No survey question, option, or thank-you wording
changed. The quiz at `/your-pattern` is a funnel, not the measuring device, and
`src/lib/questions.ts` is untouched.

### Expanded Playwright QA, security and copy suites, three new editorial moments, and multi-agent sync rule
The site now carries automated end-to-end coverage across four layers on both phone and desktop viewports: positive user flows and SEO discovery, negative and edge-case flows (404 handling, horizontal overflow, rapid double-clicks, branch re-routing, validation rejection, and offline save resilience), security and privacy checks (response headers, `X-Robots-Tag` enforcement, zero third-party requests on sensitive routes, consent cookie boundaries, XSS escaping, and secret isolation), and automated copy, typo, voice, and sentence-assumption checks (brand casing, doubled words, banned clinical terms, marital assumptions, solo wording, and alt text).

The new offline-save negative spec caught a real bug in `QuizClient`: when the network dropped during the final `complete()` server action, the promise rejected without a `.catch()`, stranding the visitor on the final question instead of showing their starting point. `QuizClient` now falls back to computing `resultPath()` locally with no `claim_token` on network failure and catches background `saveProgress()` errors cleanly.

Three new art-directed editorial moments (`pause.jpg`, `reconnection.jpg`, and `reflection.jpg`) join the seven photographs already on `main` (preserving `family.jpg`, `family-breakfast.jpg`, `family-toddler.jpg`, and the regenerated `listening.jpg` from #41 and #44), placing `pause.jpg` on `/how-it-works` and `reflection.jpg` and `reconnection.jpg` on `/research` while keeping `/your-pattern` and `/whatdoyouthink` free of photography. All ten photographs are indexed in the XML image sitemap.

`CLAUDE.md` gains an explicit multi-agent sync rule on top of #42: always check the latest `main` and open pull requests before starting or pushing so concurrent work from multiple assistants or contributors is never overwritten.

The instrument did not move. No survey question, option, or thank-you wording changed.

### Nobody appears twice, and two more families
`hero-couple.jpg` and `listening.jpg` shipped on 9 Dec with what reads as the
same man, paired with a Black woman in one and a white woman in the other.
Same lens, same light, same palette in every prompt, and the model returned
the same face. A man beside two different women reads as one relationship
ending and another starting, which is the opposite of what this product is
for.

`listening.jpg` is regenerated. The man is now in his forties with short locs
and wire framed glasses, and shares nothing with the hero. The prompt in the
README carries those details, because they are the only thing keeping the
cast apart. The rule is written down beside the prompts so the next person
does not have to rediscover it.

**Two more families.** `family-breakfast.jpg`, a Black couple with their
white son, and `family-toddler.jpg`, a Black mother and a white father with
their toddler. The site had one family and it was white.

**The placement `de9ae21` reverted is restored.** That commit was branched
from before #41 and carried the old `/how-it-works` forward, which removed
the `family` figure and 18 lines of this changelog. `family` closes that page
again.

Every photograph is now used, and `walking` is no longer on two pages:
`/` takes `familyToddler` where it had `walking`, `/about` keeps `walking`
and gains `familyBreakfast`, `/how-it-works` keeps `listening` and regains
`family`.

Still AI generated placeholders, still not licensed stock. The instrument did
not move.

### The wordmark's letters close up
`KOOS` was reading as three pieces, `K`, `OO`, `S`, rather than one word. The
gap between the K and the first O was 9.6px of clear space at the drawn size,
wide enough that the eye separated them, and the two O's overlapped by only
5.6px, so the shared lens that is the entire idea of the mark was barely
visible.

The O's move to `cx` 53 and 73, which closes the gap after the K to about 3px
and deepens the overlap to 9.6px. The S follows. Everything to the right of
the S, the connector and the whole of AYO, shifts left by exactly 14 so the
spacing inside AYO is untouched: this tightens KOOS, it does not redraw the
lockup. Both viewBoxes lose the 14 they no longer need.

`docs/brand/logo/06-wordmark-koos-short.svg` and `07-wordmark-koos-ayo-joy.svg`
carried the same coordinates as the component and move with it, so the guide
does not now disagree with the site.

The two `.outlined.svg` variants are left alone. They were already on different
geometry from the component before this change, and bringing them into line
means re-exporting outlined letterforms, not editing numbers.

No colour moved, both guards pass, and the instrument did not move.

### How pull requests are made and merged, written down
Three rules changed in conversation, and only one place makes them stick, so
`CLAUDE.md` now carries them. A session that has not read that thread reads
the file instead, and the file was still saying the opposite.

**Pushing and opening a pull request no longer need to be asked for.** Merging
still does, and is done by a human by hand. That split is the point: the cost
of an unwanted branch is a branch, the cost of an unwanted merge is
production.

**Check the pull request before pushing.** Twice on 9 Dec a branch looked
unpushed when its pull request had merged and the branch had been deleted.
Pushing would have recreated a branch the merge tidied away. A local branch
with no remote counterpart usually means the work landed.

**Every pull request stands alone, arrives without conflicts, and says how to
test it.** The independence rule is new and this repository has already broken
it once: #41 depended on #40, because the photograph was committed in one and
placed in the other. Under this rule that is one pull request.

No behaviour changed and no respondent sees anything different. The instrument
did not move.

---

## 9 Dec 2026

### The five website photographs, generated and wired in
`public/photos/` was empty and every `<Figure>` on the site drew its warm
placeholder block. The five photographs the layout expects now exist, and
`src` is set on all five entries in `src/lib/photos.ts`, so the pages render
photographs instead of named gaps.

Generated with Nano Banana 3 from the prompts already committed in
`public/photos/README.md`, unchanged, at 3:2 and 2K, then resized to 1600px
wide and saved as JPG under 400KB each. The prompts were read out of the
README by the generator rather than retyped, so what produced these files is
exactly what the repository documents. Each file was checked against its
prompt and against its alt text before committing; no alt text needed to
change.

**These are placeholders and are not licensed stock.** They are AI generated,
and the Product Owner's decision that licensed photography replaces them
before launch is unchanged. The README said the directory was empty on purpose
and pointed at an earlier set generated into Canva; both statements were true
when written and are not now, so the README says what is actually here.

### Five pages, a sitemap, and a guard that was letting claims through
`/how-it-works`, `/about`, `/research`, `/terms` and `/contact`. Their menu
entries were already in `lib/nav.ts` marked `planned`, so this pull request
flips five words and the links light up. Nothing was linked before it existed.

**`/how-it-works` is the page that needed the most care.** It is the only page
that names the six experiences from Brief v2 section 6, and none of them is
built, so every sentence is in the conditional. It is also the page where a
reader could most reasonably come away thinking they can go and use these
today.

**`/terms` is version 1 and has not had a legal review.** The Product Owner
asked for it and will put it to legal. It deliberately covers this website
only: no accounts, no payment, no subscriptions, because none of that exists
here. `app.koos-ayo.com` is a separate deployment and needs its own terms
before it opens. Writing speculative clauses for a product nobody has built is
how terms end up describing the wrong thing.

**`/contact` has no form, on purpose.** A form would route whatever somebody
typed through a third party first, and the messages most likely to arrive here
are personal. It also carries what to do if you are not safe, because an
address on a relationship site will eventually receive that message.

**`/research` states no respondent count.** The production table still holds
test rows from 28 October, so any number printed today would be wrong, and a
number on a public page is exactly the kind of thing that gets quoted back.

**The sitemap and robots.txt are derived, not written.** Both read the same
navigation the header and the footer read, minus one list of routes that ask
not to be indexed. A hand written sitemap is a list of pages that were true
once. Two tests check the exclusion list against what the pages actually send,
in both directions: a page that sends noindex and is not on the list, and a
route on the list that quietly stopped sending it.

**`scripts/check-claims.py` was letting claims through, and the fix came out
of testing it.** The terms page tripped it on "Nothing on this site is a
diagnosis of you", which is the site disclaiming the thing. Adding "nothing"
to the list of negations fixed that and opened a hole: the guard asked whether
a negation appeared anywhere in the sentence, so "Relationship Playbook learns
what works for you and nothing wider" was waved through. Negation is now
positional, within six words of the thing it negates, and the false sentence
above was fed back in to confirm the guard bites again.

**The same guard was missing the subject.** It only looked at sentences naming
one of the six experiences, so "KooS helps you pause before you react" went
unnoticed, in the site-wide meta description, which is the most syndicated
sentence on the site. The footer carried the same shape. Both are now in the
conditional, and the guard watches for the product name as the subject of a
capability verb. That rule is deliberately tight: the first attempt put "KooS"
in the feature list and flagged four files, none of them a claim, because the
sentence splitter reads a TSX file without punctuation as one long sentence
and the name appears in imports and titles.

A test also caught `/your-pattern` having no canonical URL, which it has had
since it was written.

The instrument did not move.

### The home page, rebuilt around the quiz
Nine sections instead of six, and all of them point at one thing: starting the
quiz at `/your-pattern`. The old page sent people to the research survey, which
is being retired. Hero, the feeling the page has to name, the quiz pitch, the
loop, why this is not a chatbot, privacy, what KooS is not, and a last ask.

**The hero headline is the first split test.** Promise led ("Learn how your
relationship actually works") against problem led ("It is not the argument. It
is the next thirty seconds."). The variant is read from the cookie on the
server, so the headline is correct in the first byte and does not flicker from
one version to the other while the page loads. Only the buttons run in the
browser, because only the buttons report a click.

**Photographs, and an honest gap where they are not.** The brand direction
changed on 9 Dec to real photography of couples, so `src/lib/photos.ts` names
every photograph the site expects together with its alt text. No files are
committed yet: while a file is missing, `<Figure>` draws a warm block naming
the subject, which is honest about what is missing instead of showing a broken
image. Placeholders were generated to settle the layout and are listed in
`public/photos/README.md`; licensed photography replaces them before launch.

**A menu item can no longer point at a page that does not exist.** The
navigation landed before the pages it lists, so `/how-it-works`, `/about`,
`/research`, `/terms` and `/contact` were in the header and the footer and all
returned 404. Each entry now carries `live` or `planned`, only live entries
render, and a test fails the build both ways: a live entry with no route, and a
route that exists while its entry is still marked planned. The second is the
quieter mistake, because the page ships and nobody can reach it.

**Nothing in the copy states a number.** The question count comes from
`lib/quiz.ts` and the quiz link from `lib/nav.ts`, because the quiz is going
from eight questions to twelve and a number typed into marketing copy becomes
wrong on the day that lands, with nothing failing.

The instrument did not move.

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

### The design foundation for the full website
The site is becoming a real public brand rather than a survey with a homepage
attached. This is the groundwork: the pieces every page after it needs.

**Montserrat replaces Inter as the voice of the site.** Product Owner decision.
**Inter does not leave**, and must not: `wordmark.tsx` draws the logo as live
`<text>` against Inter's metrics, and `logo/font-dependency-test.png` records
the word breaking without it. The wordmark names Inter inline so no change to
the body font can reach it, and a test asserts that.

**Photography is allowed, reversing a rule in this guide.** It said no stock
photography of smiling couples, on the argument that a beaming pair on a beach
undercuts a product about the hard bit. The argument holds against bad
photography, not against the category. The guide now says what to use (real
couples, black and white skin, mixed couples, with children and without, a
range of ages, quiet moments as well as happy ones) and what to avoid (laughing
at the camera, aspirational staging, posed conflict). The test is unchanged:
would someone mid-argument feel spoken to, or sold to. **Still nothing on the
survey or quiz routes**, where an image competes with the question.

**`<Figure>` is the only way an image reaches the page.** It fixes the aspect
ratio before the bytes arrive so nothing shifts, requires alt text in the type,
passes `sizes` so a phone is not served a desktop file, and lazy-loads anything
not above the fold. No photographs are committed yet, so it renders a warm
placeholder naming its intended subject rather than a grey box.

**A real mobile menu.** A `<dialog>`, not a div with a z-index, so the browser
traps focus, closes on Escape and makes the page behind it inert. The quiz
button is pinned at the bottom where a thumb is.

**Navigation is defined once** in `lib/nav.ts`, read by the header, the footer
and later the sitemap. `/results` existed, was linked from the footer, and was
missing from every written list of routes; one source stops that recurring.

**A guard borrowed from the SprintHelm system: `check-claims.py`.** It fails
the build when the site claims a capability that is not built, which is the
exact failure mode brief section 17 is meant to prevent. It took two rounds to
make honest. It first flagged "it won't diagnose you" as a diagnosis claim,
because it could not see negation; then it flagged "No app can guarantee a
relationship" because JSX had wrapped the line and the splitter tore the
sentence in half, leaving "guarantee a relationship." on its own. Both fixed,
and it was checked against a real claim to confirm it still bites.

**The e2e browser path is no longer written down.** The config finds the
container's chromium itself. The old path named a version, the container was
rebuilt, and every spec failed against a path that read like a fact in
`CLAUDE.md`.

Two regressions this introduced and fixed: a sticky marketing header squeezed
the survey between two fixed bars, so it is opt-out and the survey opts out;
and the footer rewrite moved the wordmark out of the legal band, which both
broke a test and ignored the Product Owner's instruction that the logo sits
beside the copyright.

The instrument did not move.

## 18 Nov 2026

### The starting point is the loudest thing on the result screen
It was a quiet outline box holding two words, sitting under a headline three
times its size. The one thing a person is meant to leave with was the thing
they scrolled past.

It is now a tinted panel with an accent outline, carrying the product name,
**one line on what it actually does**, and three concrete things they get.
"A quiet warning when it starts again" is something a person can picture
happening to them on a Tuesday. "Understand your patterns" is what every other
app says.

`ink` and `accent` on `accent-soft` are now both guarded pairs in
`contrast.py`, which is why the fill is that colour and not a new one: 5.53:1
in light, 6.29:1 in dark, and the outline clears 3:1 against the card behind
it. Fifty-eight pairs pass.

**It reveals once and then stops, rather than pulsing.** A loop lasting more
than five seconds needs a control to stop it under WCAG 2.2.2, it reads as an
advertisement on a page about something personal, and attention that is
demanded continuously stops being attention after the second repeat. One
movement does the same job and then leaves the person alone to read. Reduced
motion is honoured, and a test asserts the panel's opacity is identical across
two reads a second apart.

The benefit copy is `[PROPOSED]`: the six feature names come from MVP Brief v2
and are fixed, but these descriptions of them are new and need Product Owner
approval before they count as baseline.

The instrument did not move.

### A shorter path for someone who is not with anyone
The first question offered "Single at the moment" and "Separated or divorced",
and then asked six more questions about a relationship the person had just said
they are not in. The worst of them was "If one thing changed, what would it
be?", whose options all begin with **We**.

Offering those two answers and ignoring them is worse than not offering them.

Either one now leads to **four questions instead of seven**, about patterns
rather than a partner and written in the past tense, ending where the Product
Owner's original question 9 ended: *prepare myself for a healthier future
relationship*.

**Separate ids, not reworded versions of the main ones.** "What was hardest"
answered about a relationship that ended is not the same measurement as "what
is hardest" answered about one that is happening, and putting both under one id
would quietly average two different questions together. A test asserts they
never collide.

The result copy branches too, because the partnered version says "your next
disagreement" to somebody who is not having one. Same four destinations, since
those are product features and they apply either way.

**The counter follows the branch.** It reads "2 of 5" on the short path, not
"2 of 8": a progress bar promising a total nobody will reach is its own small
betrayal. Changing the first answer re-routes immediately rather than stranding
someone part way down a path that no longer applies, and an e2e spec covers
exactly that.

Two guards earned their keep. The branch guard rejected the new rules until it
was taught about the solo options, which is what it is for. And the new
no-partner test caught one of my own options, "We could not talk about the hard
things", which presumes a couple; the option was rewritten rather than the test
relaxed.

The instrument did not move. The survey is untouched.

## 17 Nov 2026

### A quiz taken before signing up follows you into the account
The result screen now links to sign-up carrying the row's `claim_token`, so
answers given on koos-ayo.com before anyone had an account are attached to the
account they then create. That is what makes the escalation question worth
asking again later: without it, every account starts from nothing and there is
no baseline to compare against.

**The token is opaque and single use.** A random uuid that says nothing about
the person and nothing about their answers, generated when the row is written
rather than read back, because reading it back would mean chaining `.select()`
onto a write and PostgREST answers `42501` on a table with RLS on and no
policies.

**No token when the write failed.** The link is then a plain one. Promising
someone their answers are waiting when no row was written would be worse than
saying nothing at all.

The published notice gains a paragraph describing exactly this, because it is
the one part of the quiz where answers stop being a loose record and become
attached to a person.

The instrument did not move.

## 16 Nov 2026

### The quiz gets an end-to-end suite, a working sound, and a face
**The sound was silent, and three separate things were wrong with it.** It
played at 110Hz, which laptop and phone speakers roll off hard below; at a
level of 0.045, roughly -27dBFS; under a 420Hz low-pass that cut most of what
little was there. And it never called `resume()`, so on Safari and iOS the
context stayed suspended and produced nothing at all, with no error anywhere.

It is now **music rather than a tone**, which the held chord never was: a held
chord reads as a test signal, which is the opposite of calming. Four chords in
a slow loop, nine seconds each, each one breathing in over about four seconds
and out again, with single notes falling across them at a pace closer to a
resting heartbeat than to a melody. A generated reverb, noise with an
exponential decay rather than an impulse file, so notes end by fading instead
of stopping.

The progression is i, VI, III, VII in A minor. It never lands firmly on home,
so it does not ask for attention, and it carries no major-key brightness
telling someone to feel better than they do: a quiz about difficult
conversations should not sound cheerful at them.

Still generated in the browser, so still no file to download and no third-party
host. Still quiet, and still off by default.

**The quiz now has an end-to-end suite**, which it should have had when it
shipped. Eight specs across a phone and a desktop viewport: nothing is stored
before consent, the consent screen says what is kept, all eight questions walk
through to a result, **the result actually follows the answers**, Back returns
the previous answer rather than losing it, the multi-select stops at its limit,
no third-party request is made, and the sound starts when asked.

The sound spec asserts on the audio graph itself, because that is the only way
to tell "playing quietly" from "not playing". It was checked against the broken
version: it fails on 0.045 and passes on the fix.

**A mark, and a less empty page.** Two overlapping circles with the lens picked
out, which is the wordmark's own idea rather than a new one, plus a soft wash
behind the card. Deliberately not an illustration of a couple: the brand guide
rules out the stock-photography cliche, and a drawing of two people has the
same problem of telling someone what their relationship should look like before
they have answered anything. The wash is scoped to this route rather than added
to `globals.css`, which is the shared token file copied into `apps/app`.

The naming guard caught the new component's own doc comment writing KOOS. That
is the guard doing exactly what it was added for.

This work sits on top of the Next.js and zod upgrade rather than beside it,
because it has to: on 16.4.2 `next build` now fails with a `SecurityFatalError`
on every run rather than once, so the branch could not build at all until the
upgrade was underneath it.

The instrument did not move. No survey copy changed.

### The product is written KooS
**Product Owner rule, 16 Nov 2026.** Capital K, two lower-case o's, capital S,
everywhere the name is set as text.

**The logo is the only exception.** The wordmark draws KOOS-AYO and the two
overlapping O's are the whole idea of the mark, so it keeps its own
letterforms. `tests/naming.test.ts` fails the build on `KOOS` anywhere else.

**The survey follows the rule too, and that cost nothing.** Its privacy box
bullet now reads "the KooS research team".

I first held this back, on the grounds that respondents had already answered
under the old wording and changing respondent-facing text mid-collection
invalidates comparison. That was wrong, and the repository already said so:
`build_jira_csv.py` records this exact bullet as **"helper copy in the privacy
box, not the instrument. No question, option or the thank-you text moved"**, and
it was rewritten once before on that basis, when the public results page was
added. The instrument rule protects questions, options and the thank-you text,
and none of those contain the product name at all.

So **the instrument did not move**, and no comparison is affected. The naming
test now carries one exemption, `wordmark.tsx`, instead of two, and asserts
positively that the study title and the eyebrow are unchanged. `intro.eyebrow`
keeps `KOOS-AYO`, because that is the wordmark.

### An onboarding quiz at /your-pattern, and a notice that covers it
Eight questions about what happens when someone disagrees, one per screen,
ending on the single thing most likely to change how the next one goes.

The first draft called it "eight questions about how you argue". That labels
the person rather than the moment, which is the opposite of voice rule 2 in the
brand guide: describe behaviour and impact, never character. A test now fails
on the phrase. An advertisement
can point at it, and the result screen hands people to sign-up.

**It is not the research instrument, and the code says so loudly.**
`questions.ts` is a measuring device: 38 questions, verbatim, guarded so one
reworded option fails the build, because comparison across responses depends on
the wording never moving. The quiz is a funnel and will be edited often. Held
to the instrument's rules nobody could improve it; sharing the instrument's
ground would produce two datasets that disagree and a respondent answering the
same thing twice.

**The draft had fifteen questions and now has eight.** Every one that remains
changes what KooS does on someone's first day; duration, past challenges,
feelings during conversations, habit to improve and what progress looks like
either overlapped something kept or changed nothing. Options are capped at five
a screen: a ten-option list is survey grammar and it is what makes a funnel feel
long.

**One question is new and is the reason the rest exists.** How often a
disagreement ends up being about something worse than it started as. It is
behavioural rather than attitudinal, so unlike "how would you describe your
relationship" it actually moves inside eight weeks, and it is precisely what
Reaction Interrupt targets. It is the question to ask again at week 4 and week
12, which is what starting longitudinal at onboarding means in practice.

**The quiz does not ask about faith, and a test fails if it ever does.** The
draft did. That is special category data under Article 9: explicit consent, and
a higher bar on the whole record, which is why the survey's own faith question
is handled the way it is. A public landing page reached before anyone has read
anything is the worst place to ask. It belongs in the product, after sign-in, as
a setting with its own consent.

**The published notice was extended in the same pull request, not afterwards.**
It covered the study only, so storing quiz answers under it would have been
processing beyond the purpose anyone was told about. The quiz now has its own
section: consent under Article 6(1)(a), given by starting and never before,
what is kept, how long, and the cookie. Survey answers and quiz answers sit in
separate tables with nothing joining them, and the notice says so, because the
survey's promise of anonymity is the thing that would quietly stop being true.

`0002_quiz.sql` locks `quiz_responses` exactly as the research tables are
locked: RLS on, zero policies, `anon` and `authenticated` revoked, only the
server's secret key writes. A test asserts the migration contains no
`create policy`.

The footer moved out of the homepage into a component and now appears on every
page. A page an advertisement points at is exactly where someone wants to see
who is asking, and the company name still comes from `operator.ts`, so the
footer and the privacy notice cannot name two different entities.

No analytics and no advertising pixel, on this page or any other. The survey's
own respondents put data security and privacy first and second among their
objections, and about half said a privacy concern would stop them using a
product like this. A tracking pixel on the page where we ask how someone argues
would be the cheapest possible way to prove them right.

**An optional background tone, off by default.** Two detuned sine waves
generated in the browser, a few hundred bytes of code rather than a megabyte of
audio: nothing to download on a phone, and no third-party host to request it
from, which is the point on a page that otherwise has no third-party connection
at all. Off until someone asks, because audio that starts by itself is blocked
by browsers on most first loads and unwelcome on a train. The choice is
remembered per browser.

Checked at 390, 768 and 1280 pixels: no horizontal scroll at any width.

A focus ring was appearing around the question heading on load. The heading
takes focus on every step so a screen reader announces the new question, and
Tailwind's `outline-none` loses on specificity to the global focus rule. It is
suppressed properly now: a keyboard user still hears the heading, and nobody
sees a box drawn round text they did not tab to.

The instrument did not move. No survey copy changed.

### Next.js and zod upgraded, two advisories closed
`npm audit` reported two vulnerabilities, the same two in both repositories: a
moderate one in Next.js 16.4.2 and a high one in zod 3.23.8, where oversized
constrained collections can exhaust memory during validation. Next.js was also
refusing to build without first showing a security notice.

`next` 16.4.2 to **16.4.6**, `zod` 3.23.8 to **4.6.7**, both pinned exactly.
`npm audit` now reports **0 vulnerabilities**.

**zod 4 is a major version and it broke exactly one thing.** `z.record()` now
requires the key schema as well as the value schema. The single-argument form
used to infer `Record<string, T>`; without the key, zod 4 infers a partial
record whose values are possibly undefined. All ten type errors after the
upgrade traced back to one call in `results.ts`, and supplying `z.string()` as
the key fixed every one of them. That call describes the published counts, where
`null` means "suppressed, the cell is too small to publish safely" and `0` means
"nobody chose this", so the distinction the schema protects is the one that
matters most on that page.

`.string().email()` is deprecated in zod 4 but still works, and the survey's
validation is exercised by the end-to-end suite rather than assumed.

Verified: typecheck, 64 unit tests, both guards, the build, and the full
Playwright suite across a phone and a desktop viewport.

**The instrument did not move.** No respondent-facing copy changed.

## 15 Nov 2026

### The closing date is dropped and collection stays open
The results page published 15 November as the last day to take part, and
**nothing enforced it**. The date lived only on that page; `/whatdoyouthink`
had no check and would have gone on taking answers. From today the page would
have said "Closed" over a survey that was still collecting.

Rather than let the page contradict the survey, the claim is withdrawn.
Collection continues and the panel reads "Open now" beside the running count.

A date is a promise to a respondent, so it comes back only when something
actually closes the survey on it. A test now fails the build if a closing date
reappears on the page without a matching check in the survey route.

**The instrument did not move.**

### The results page shows how the study is going
Product Owner: 150 respondents, closing 15 November 2026, running count shown
from 10. The page now carries the target, the days left and a progress bar
instead of only saying the study is open.

**The count is live; the figures are not.** A respondent count is not an
answer, so it anchors nobody: knowing forty people have taken part does not
change what you would say you would pay. The results themselves stay a reviewed
commit behind `status: closed`.

It reads **"47 respondents of 150 so far"** with a progress bar, the share of
the target, and the days left as a chip. Respondents, not people: the word
matches what the rest of the page calls them.

**Below ten, the count is hidden and only the closing date shows.** Social proof
runs both ways, and "3 of 150" tells a visitor that nobody is doing this, which
is the opposite of what the bar is for.

**Correction to what was written yesterday.** The results page was described as
never querying the research tables. It now does, once an hour, for `count(*)`
with `head: true`, so no row and no answer is returned. The credential was
already on the site for the survey's own writes, so this adds no exposure, and
the alternative, a daily job committing the number, would have had to push past
branch protection on `main`.

A failed count never takes the page down: it renders without the number.

### A failed save now says why, without saying what
The first live save failure on Vercel produced "Sorry, that didn't save" and no
trace anywhere. `actions.ts` caught every error and returned the generic message
without logging, so the runtime logs were empty and the only way to diagnose it
was curl against Supabase by hand. That cost days.

The rule it was honouring is right: no answer text, no email, no payload, ever.
The implementation was the blunt version of it, logging nothing at all.

`src/lib/save-failure.ts` is the narrow fix, and it is an **allowlist** rather
than a redaction, so a future error shape cannot leak content by being
unanticipated:

- a PostgREST failure logs its **code only**, `42501`, `PGRST106`. The message,
  details and hint are withheld, because PostgREST echoes row values into
  `details` on a constraint violation. That is the actual leak path.
- a configuration failure logs its message, because we wrote it and it names an
  environment variable rather than a value. `ConfigError` is a new type so this
  can be told apart from a database error rather than guessed at.
- anything else logs its type name and nothing more.

Two tests, both verified failing before the fix: one feeds an error whose
message, details and hint all contain answer text and asserts none of it
survives, and one reads `actions.ts` and fails the build if any failure path
swallows its cause silently again.

### Hetzner and Coolify are gone, and the privacy notice says so
The site now runs on Vercel, with functions pinned to Frankfurt, DNS at
Namecheap and no Cloudflare in the path. Cloudflare was planned but never
actually used.

The part that mattered most was not the deletion. **The published privacy
notice named Hetzner and Cloudflare as processors**, and from the moment the
site moved that was not a stale document but an inaccurate disclosure. It now
names Vercel Inc. and Supabase, states that the code handling answers runs in
Frankfurt, and says plainly that Vercel is an American company so access from
outside the EU is possible under standard contractual clauses.

The storage claim is kept and kept **narrow**: answers are stored in the EU,
because Supabase did not move. It is the handling that crosses a border, and
conflating the two would have been the easy way to say something untrue.

An end-to-end test now asserts the processor list, at both viewports, and fails
if Hetzner or Cloudflare reappear. `docs/gdpr/ropa.md` in the private repository
changes in the same pass, because a regulator compares the two.

Deleted with the host: the `Dockerfile`, `.dockerignore` and
`output: 'standalone'`, which existed only to build a small image for Coolify
and had no remaining reader. `CLAUDE.md` gains a Hosting section recording the
canonical host, the `fra1` region, and why the Namecheap nameservers must not
be moved.

**The instrument did not move.**

### How work is done here is now written down
`docs/engineering-standards.md` is the Product Owner's universal project rules:
reason as the senior expert for the discipline the task belongs to, inspect
before acting, verify before concluding, gate the answer before giving it,
challenge your own solution, label what is verified against what is inferred,
and treat infrastructure and production as high impact.

The canonical copy is in the private repository. This copy exists so this
repository is workable on its own, and `CLAUDE.md` carries the operative summary
so it is always loaded rather than only on disk.

No behaviour changed and no copy a respondent sees changed. **The instrument did
not move.**

### PGRST125: the save failure, and the two things that let it hide
`SUPABASE_URL` in Vercel carried `/rest/v1` on the end. supabase-js appends
`/rest/v1` itself, so every write went to `/rest/v1/rest/v1` and PostgREST
answered PGRST125, an unrecognised path. The survey could not save for three
days.

Two things kept it hidden, and each has a fix.

**The error was swallowed.** Fixed separately, earlier today. The log line that
finally named it, `koos: save-section failed, postgrest code PGRST125`, only
existed because of that change.

**The same variable was correct in GitHub Actions**, so the daily keep-alive
stayed green throughout and pointed away from the cause. `supabase-server.ts`
now rejects a `SUPABASE_URL` carrying any path, with a message that names the
variable and the code it prevents. A wrong value now fails loudly at the first
call rather than looking like a connection problem.

**The instrument did not move.**

### Every pull request now ships with a merge order
Product Owner rule. Opening the work is not finishing it: the handover has to
say which order things land in and why.

It is written down because the gap had already cost something. The ROPA half of
the host move merged while the privacy notice half sat open, so for a while the
Article 30 record named Vercel and the published notice still named Hetzner and
Cloudflare. That is the exact mismatch a regulator compares for, and nothing in
the process had said "these two merge together".

The rule also covers the smaller recurring case: two open branches both adding
an entry to `CHANGELOG.md` under today's date insert at the same point and
conflict every time. Three merges in a row have hit it. Naming which branch
needs the rebase is cheaper than discovering it at the merge button.

### A public results page, with the figures withheld until the study closes
`/results` is new, linked from the footer. It renders a **committed JSON file**,
so the public site never holds a credential and never queries the research
tables. Publishing is a reviewed commit, not a runtime behaviour, and there is
nothing on the page to leak.

**It shows no figures yet, deliberately.** The file says the study is open, and
the page says so too. Publishing results during collection biases the sample:
later respondents anchor on what earlier ones said, and willingness to pay is
both the most susceptible answer and the hardest signal in the instrument to
get. The rule is in code, not in anyone's memory.

**The schema is the privacy notice, enforced.** `src/lib/results.ts` validates
the file at build time and fails the build on: the faith question appearing at
all, a free-text question, a count published below the suppression threshold, a
count larger than its own base, or a drop-off reach that rises. Two of those
were verified failing before shipping.

**Charts, and the ones deliberately not built.** A donut for completion, which
is two slices of a real whole. A drop-off chart for how far people got, which is
what keeping partial answers exists to produce. There is **no pie per question**:
half the questions are "select up to three", where answers do not sum to the
number of people and slices would add past 100%, and the rest have five to nine
options, past the point where slices can be told apart.

The eight section colours were tested as a chart palette and failed on chroma,
colourblind separation and normal-vision separation, so they are not used for
one. Every chart is single-series in the accent, which needs no palette.

Inline SVG, no charting library: the page stays a server component, ships no
JavaScript, and gains no third-party dependency.

**The instrument did not move.**

## 27 Oct 2026

### The instrument can now be exported as JSON
`npm run instrument:json` prints every question, option and selection limit.
Nothing secret: all of it is already served to anyone who opens the survey.

Why it exists: the analysis of responses lives in the private repository,
because what the answers say about what to build is roadmap and this repository
is public. But the instrument lives here, and it is the only place question ids
and option texts are defined. Without an export the analysis would have kept its
own copy, and that copy would have been wrong the first time the instrument
moved. It reads this instead, at runtime.

That analysis tags answer options with the product experience they are evidence
for, and it keys on **option text**. So a reworded option there does not just
change a label, it silently stops counting. A test asserts the export carries
every question and every option in order, which is what turns that silent
failure into a red build.

**The instrument did not move.** The export reads it, it does not touch it.

### `.gitignore` blocks private keys, because this repository is public
No instrument change.

On 24 Oct a `YOUR_SERVER_IP` placeholder from the go-live runbook was pasted
into `ssh-keygen`'s interactive file prompt, which wrote a live ed25519 private
key into the **private** repository's root. Nothing was committed and the
runbook is fixed there.

The guard belongs here more than there. A key committed to a private repository
is a scare and a key rotation; a key committed to this one is public the moment
it is pushed, and rewriting history does not un-publish it, because it is
already in anyone's clone and in GitHub's caches. The patterns cost nothing and
remove the possibility.

Verified no tracked file is shadowed by the new rules.

---

### The data controller is now Eben EIO Global OU
Estonian registration completed, so the controller named in the privacy notice
changes from Victor Ibrahim, a natural person, to the company. Under GDPR that
is a change of controller rather than a correction, so it is dated in the notice
itself and in the ROPA in the private repository, and the two name the same
entity because a regulator compares them.

Why it mattered: the natural-person reading existed only because a company that
is intended but not yet registered is not an identifiable legal person. It was
always meant to be temporary, and leaving it in place after registration would
have published a controller who is no longer the one responsible.

The notice also gains a "Who operates KOOS" section carrying the operator line
and the intellectual-property notice. Neither is a GDPR statement; they sit
beside the notice rather than inside it.

**The instrument did not move.** No question, option, helper line or the
thank-you text changed.

### The footer names the company, and carries the wordmark
A new band under the crisis line: the KOOS-AYO wordmark and the copyright on the
left, "Developed and operated by Eben EIO Global OU" on the right, stacked on a
phone. The plain-text KOOS-AYO that used to head the footer is gone, because the
real wordmark now sits below it.

The company name lives in `src/lib/operator.ts` and nowhere else, and the
no-hardcode guard fails the build on a second spelling of it. The footer and the
published notice disagreeing about who runs the service is precisely the drift
that guard exists to stop.

### A defect the footer work surfaced
`<Wordmark>` sizes itself inline at 1.6em, which beats any Tailwind height
class. In 14px footer type that renders the mark at 99px wide, under the 120px
minimum the brand guide sets. It now takes an explicit `width`, and an
end-to-end test measures the rendered width rather than trusting the markup,
because nothing short of a render catches this.

## 26 Oct 2026

### Warm purple theme, with a background wash
Approved from a preview rather than argued about. The ground moves from cool
grey to warm paper, teal becomes purple, and question text and section titles
take a serif (Fraunces). Options, labels and every control stay Inter, so
legibility at 16px on a phone is untouched.

Each section gets its own colour, carried in the eyebrow: the count in that
colour with a hairline running off to the right, which is the treatment that was
approved from the preview.

That repeats the count already in the progress bar. It used to matter, because a
test located the section by its text and matched two nodes, but the progress bar
now carries `section-indicator` and is addressed directly. So the repetition is
a visual choice rather than a trap, and the duplicated copy is aria-hidden so a
screen reader hears the position once.

**The background is CSS, never an image.** Two soft radial washes and a faint
ring grid echoing the overlapping O's of the wordmark, fixed so it never
repaints on scroll. A photograph behind text cannot be guaranteed to clear WCAG
at every scroll position, it costs real bytes on a phone partway through an
eight minute survey, and the brand guide already rules out stock photography of
couples as the category cliche. It changes no contrast measurement, because
every card and control sits on an opaque fill above it.

Contrast was computed **before** the preview was shown, not after. Two section
colours failed, dusty blue at 4.05:1 and sage at 4.44:1, and were darkened to
5.09 and 5.47. `scripts/contrast.py` now asserts 54 pairs, up from 38, including
all sixteen section colours in both themes.

**The instrument did not move.** Nothing here touches a question, an option or
the thank-you text.

## 23 Oct 2026

### The home page says build, not write
The closing section read "Before writing the product". You write code or copy;
you build a product. Two lines above, the heading already says "We're deciding
what to build", and the privacy notice says "what to build, and what not to
build", so write was the only outlier on the site.

It now reads "Before we build anything", which also avoids repeating "the
product" straight after "what to build" and makes a stronger promise: nothing is
decided yet, so the answer counts. That is the whole argument for filling it in.

Marketing copy, not the instrument. `questions.ts` is untouched, so nothing here
affects comparison across responses.

### The notice says European Union, not Frankfurt
The project was created in Supabase's general **Europe** region, which deploys
to an available EU region by capacity rather than to a named city. The published
notice named Frankfurt twice, which is a claim we cannot stand behind.

It now says the European Union. A narrower claim can be wrong and a broader true
one cannot, and the EU boundary is what the transfer rules actually turn on. No
personal data leaves the EU either way, so nothing about the lawful basis
changes. The matching ROPA change lands in the private repo at the same time.

### The selection-limit spec hung on a disabled option
Second CI run: 19 passed, 2 failed, down from 6. The remaining failure was the
limit spec timing out, and the cause was the spec clicking every option in turn.
Once the maximum is reached the remaining inputs are `disabled`, so Playwright
waited the full timeout for an element that was never going to become
actionable, and reported it as a plain timeout.

It now selects exactly the maximum, asserts the live "3 of 3 selected" counter
a respondent actually sees, and then asserts the next option is disabled rather
than trying to click it. Which question, which section and what the maximum is
all come from the instrument.

The suite timeout went from the 30s default to 90s, because these drive a real
survey against a real database and walking to a later section is several round
trips. The short timeout was turning a hang into something that looked like
slowness.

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

### Navigation sticks to the bottom of the screen
Back used to be a scroll away at the end of a long section. The options
considered were a clickable progress bar and a second Back/Next pair at the top;
both were rejected. Eight clickable segments give about 45px targets at 390px
against the 52px rule, and turn a `role="progressbar"` status element into eight
tab stops. A second pair spends the top of a phone screen duplicating the
primary action.

A sticky footer solves the actual complaint, which was reachability rather than
there being only one Back. Solid `bg` with a top hairline, because the
three-layer rule asks for both and a translucent bar lets option text show
through as the page scrolls under it. The padding clears the iPhone home
indicator.

Two things this turned up, neither of them visible in the code:

- The hint explaining why Start is disabled rendered **after** the nav, so a
  sticky bar pushed it under the pinned footer. Moved above the control it
  explains.
- Three versions of the end-to-end check were wrong before the layout was: it
  picked a paragraph inside the bar, then measured mid-scroll before the scroll
  had settled. The layout was right each time. Verified by regression in the
  end: removing `sticky` fails the check, restoring it passes.

### The concept box no longer counts sections
`screen === 4` pinned the concept description to a section by number, so
reordering or inserting a section would have floated it onto the wrong one
silently. The section now carries its own `conceptBox`, so position comes from
the instrument.

`conceptBox` moved above `sections` in the file, because a const is not hoisted
and referencing it later would fail at module load rather than at build.

Screen 0 became a named `INTRO` for the same reason, and the no-hardcode guard
now flags section indices as well as question ids and table names. Verified by
regression.

### The privacy notice opens in a new tab
Reading it mid-survey used to navigate away from the form. The resume fix would
now bring answers back, but making someone rely on that to read the notice they
are consenting to is the wrong trade.

The link carries `rel="noopener noreferrer"`, which `target="_blank"` requires:
without `noopener` the opened page can reach back through `window.opener`. The
label says "opens in a new tab" out loud, because a link that spawns one
silently is disorienting for screen reader users.

Covered by an end-to-end check, verified by regression: removing `target` fails
the suite, restoring it passes.

### Nothing ships untested: Playwright and CI
Product Owner rule: work is not complete until it is tested, confirmed and
reported, automatically.

Playwright rather than Cypress, decided after flagging that the stack document
already named Playwright and this container has its browsers preinstalled, so it
runs with no download. Revisit if it proves awkward.

Ten end-to-end checks across a **phone and a desktop viewport**, since the survey
is answered on phones. Five need no database and run anywhere: the intro, the
Article 9 and publication consent wording, the consent decline storing nothing,
the complete controller address with no placeholder left, and a chosen theme
surviving a reload with no flash. Five write rows and skip themselves without
credentials, including the regression test for the refresh bug.

CI runs on every pull request: typecheck, unit tests, the contrast and brand
guards, the build, and the full end-to-end suite against **staging**. A red check
is the answer now, not a sentence claiming it works.

One honest note: the theme spec failed on its first run and the **test** was
wrong, not the app. The toggle cycles system, light and dark, which is three
modes but two outcomes, so one click can legitimately leave data-theme unchanged.

### Refreshing the page no longer destroys saved answers
A real data-loss bug, in the one dataset that cannot be re-collected.

State began empty on every page load, and `saveSection` assigned
`answers: payload` outright. So a respondent who answered sections 1 to 4 and
refreshed came back to a blank form, and the moment they re-answered section 1
the update wrote `{section 1 only}` over the row: **sections 2 to 4 were deleted
from the database.** `last_section` also fell from 4 to 1, corrupting the
drop-off measurement that progressive save exists to produce.

The cookie made it worse rather than better. Without it they would have got a
fresh row and the earlier answers would have survived as a partial response; with
it, the overwrite was guaranteed.

Two fixes, either of which would have been enough, both kept because this is
answer data:

- The page now loads the unfinished response by the id in the visitor's own
  cookie and passes it in as initial state, so a refresh resumes where they were.
- Saves merge into what the row already holds instead of replacing it, so a short
  payload cannot truncate a row even if the client is wrong. `last_section` takes
  the furthest section reached, never the most recent saved, so going Back cannot
  make drop-off look shallower than it was.

A completed response is deliberately not resumed: the stale cookie is left
pointing at a finished row and the next save starts a new one, rather than
overwriting a submitted response.

`/whatdoyouthink` is now server-rendered per request rather than static, because
it reads a cookie. Every other route is unchanged.

Also removed two more hardcoded values found on the way: `last_section: 8` in two
places is now `sections.length`, and the cookie name, path and lifetime now live
in one module instead of being spelled out where they are used.

### THE INSTRUMENT MOVED. Two questions added, 36 to 38
**The first and so far only time this has happened.** Done before a single
response was collected, which is the only window in which it is possible: the
rule against changing the instrument exists so early and late respondents answer
the same survey, and with nothing collected there was nothing to break. After the
link is shared this is closed permanently.

**No existing question, option or the thank-you text was reworded.** Two were
added and the tail was renumbered.

New Q34, the price ceiling: "What is the most you would pay per month before it
stops feeling worth it?" Q33 already asked what price feels reasonable, which is
a different thing. A respondent who thinks EUR10 is fair may still stop at EUR5,
and that gap is the number that decides whether this can be a paid product. The
bands share Q33 breakpoints so the two cross-tabulate.

The alternative considered was making Q33 multiple choice with a limit of three.
Rejected: three ticks on a price scale stop measuring price, since adjacent bands
all inflate together and "I would only use a free version" becomes selectable
alongside "EUR10-20 per month".

New Q35, recommendation: "If it genuinely helped you, would you recommend it to a
friend or family member?" on Q32's scale, so willingness to pay and willingness
to advocate cross-tabulate. For this product the gap between them is the finding:
someone may value it highly and still never admit using a relationship app. If
Q32 runs high and Q35 low, that changes acquisition entirely.

A referral programme was considered and deliberately NOT built into the survey.
Incentivised referrals would measure the incentive rather than the product,
collecting a friend's contact details processes a third party who never
consented, and points require an identity the anonymous design does not have.
The question measures intent; the mechanism waits for the answer.

Q34 to Q36 became Q36 to Q38. That renumbering was only safe because the change
below removed every hardcoded question id.

### Nothing is hardcoded any more
Question ids, table names, schema names and environment names are now derived
from their single source. The one that mattered: the email question id was
written out in three places and derived in none, so renumbering the instrument
would have made stripEmail delete a question that no longer existed and write
respondents' email addresses into the answers table.

A test now fails the build on any hardcoded question id, table or schema,
verified by regression rather than inspection.

### Controller address completed
`Paldiski mnt 227c, 13520 Tallinn, Estonia`, closing the last blank in the
notice. Because no placeholder remains, `<Todo>` stops highlighting it and the
address renders as ordinary prose rather than as a draft. The matching ROPA
change landed in the private repo at the same time, because a regulator compares
the published notice against that record.

### Consent now permits publishing aggregates
The privacy box said answers were "used only for this research", which forbade a
public results page. Respondents are anonymous, so consent cannot be obtained
after the fact: anything collected under the old wording could never have been
published, with no way back. It now says we may publish anonymous summary
statistics, and names the three exclusions: individual answers, anything typed in
free text, and the faith question (Article 9 data). Tests guard that sentence.

**Instrument unchanged.** This is helper copy in the privacy box, the same class
of change as the Article 9 line.

### Respondents told to answer on instinct
The closing line now says to go with your first instinct "rather than the answer
that sounds best", aimed at social desirability editing, which contaminates the
willingness to pay questions worst. **Instrument unchanged.**

### "Not judging you" removed
The privacy box said we are "not in judging you or your relationship". Denying
judgement is what raises it. Replaced with what the research is actually about:
what happens in relationships, and patterns across many people.
**Instrument unchanged.**

### Sentence case, and no em dashes
Section titles moved from "Support You Use Today" to "Support you use today", and
43 em dashes were removed from `src`, replaced with a comma, colon or full stop
depending on what the sentence was doing. Both read as machine written.

A test now fails on any em dash in `src`. It allows an en dash between digits:
`18-24` and `6-12 months` are answer options from v3, where an en dash is correct
typography for a range, and they are instrument text regardless. That exception
was found by the guard on its first run.

**Instrument unchanged.** Section titles are headings, not questions, options or
the thank-you text.

### Brand guide arrived
The 22 Oct split carried `docs/brand/logo` over but not the rest of the guide, so
this repo kept a `docs/brand.md` the guide had already replaced. Added
`docs/brand/` with `foundations/` (colour, typography, naming, voice, usage) and
the rendered guide; removed the superseded file.

`scripts/check-brand-docs.py` came with it, with its CSS path corrected for this
repo's flat layout. It asserts every hex in the guide is a real token in
`globals.css`, so the palette table cannot drift.

---

## 22 Oct 2026

### Split out of the monorepo
This repository became the public home of the marketing site and the survey. The
product documents, GDPR records and backlog stayed in the private
`Victorsmilee/koos-ayo`. Nothing here should restate strategy, pricing or
roadmap: it is public.

`supabase/migrations/0001_research.sql` exists in both repositories. **The copy
in the private repo is canonical**; this one is for local development.

### Controller set to a natural person
Estonian registration of Koos-Ayo is in progress, and an intended company is not
an identifiable legal person, so it cannot be the controller. Set to Victor
Ibrahim, matching the ROPA.

`<Todo>` also stopped highlighting unconditionally. It had marked every value,
including ones already filled in, which made the notice look like a draft and
made the highlight useless as a signal. It now keys off the `[TEAM TO CONFIRM]`
marker itself.

### Initial site and survey
Marketing home page, the 36 question survey at `/whatdoyouthink`, and the privacy
notice. Progressive save so drop-off is measurable, skip logic on Q1 and Q34,
selection limits, and a honeypot.
