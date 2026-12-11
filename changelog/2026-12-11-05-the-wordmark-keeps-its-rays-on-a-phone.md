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
