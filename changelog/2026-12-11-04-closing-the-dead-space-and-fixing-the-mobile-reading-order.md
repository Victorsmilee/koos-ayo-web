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
