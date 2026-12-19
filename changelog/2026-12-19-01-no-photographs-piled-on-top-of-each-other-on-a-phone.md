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
