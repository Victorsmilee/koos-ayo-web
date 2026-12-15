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
