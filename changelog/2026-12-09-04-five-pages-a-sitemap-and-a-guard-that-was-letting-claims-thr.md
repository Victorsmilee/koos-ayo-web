### Five pages, a sitemap, and a guard that was letting claims through
`/how-it-works`, `/about`, `/research`, `/terms` and `/contact`. Their menu
entries were already in `lib/nav.ts` marked `planned`, so this pull request
flips five words and the links light up. Nothing was linked before it existed.

**`/how-it-works` is the page that needed the most care.** It is the only page
that names the six experiences from Brief v2 section 6, and none of them is
built, so every sentence is in the conditional. It is also the page where a
reader could most reasonably come away thinking they can go and use these
today.

**`/terms` is version 1 and has not had a legal review.** The Product Owner
asked for it and will put it to legal. It deliberately covers this website
only: no accounts, no payment, no subscriptions, because none of that exists
here. `app.koos-ayo.com` is a separate deployment and needs its own terms
before it opens. Writing speculative clauses for a product nobody has built is
how terms end up describing the wrong thing.

**`/contact` has no form, on purpose.** A form would route whatever somebody
typed through a third party first, and the messages most likely to arrive here
are personal. It also carries what to do if you are not safe, because an
address on a relationship site will eventually receive that message.

**`/research` states no respondent count.** The production table still holds
test rows from 28 October, so any number printed today would be wrong, and a
number on a public page is exactly the kind of thing that gets quoted back.

**The sitemap and robots.txt are derived, not written.** Both read the same
navigation the header and the footer read, minus one list of routes that ask
not to be indexed. A hand written sitemap is a list of pages that were true
once. Two tests check the exclusion list against what the pages actually send,
in both directions: a page that sends noindex and is not on the list, and a
route on the list that quietly stopped sending it.

**`scripts/check-claims.py` was letting claims through, and the fix came out
of testing it.** The terms page tripped it on "Nothing on this site is a
diagnosis of you", which is the site disclaiming the thing. Adding "nothing"
to the list of negations fixed that and opened a hole: the guard asked whether
a negation appeared anywhere in the sentence, so "Relationship Playbook learns
what works for you and nothing wider" was waved through. Negation is now
positional, within six words of the thing it negates, and the false sentence
above was fed back in to confirm the guard bites again.

**The same guard was missing the subject.** It only looked at sentences naming
one of the six experiences, so "KooS helps you pause before you react" went
unnoticed, in the site-wide meta description, which is the most syndicated
sentence on the site. The footer carried the same shape. Both are now in the
conditional, and the guard watches for the product name as the subject of a
capability verb. That rule is deliberately tight: the first attempt put "KooS"
in the feature list and flagged four files, none of them a claim, because the
sentence splitter reads a TSX file without punctuation as one long sentence
and the name appears in imports and titles.

A test also caught `/your-pattern` having no canonical URL, which it has had
since it was written.

The instrument did not move.

