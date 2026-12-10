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
