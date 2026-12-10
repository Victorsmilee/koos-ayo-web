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

