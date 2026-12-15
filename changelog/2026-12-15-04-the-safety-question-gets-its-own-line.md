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
