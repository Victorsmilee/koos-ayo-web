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
