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
