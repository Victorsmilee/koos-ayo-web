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
