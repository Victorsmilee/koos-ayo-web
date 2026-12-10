### The product is written KooS
**Product Owner rule, 16 Nov 2026.** Capital K, two lower-case o's, capital S,
everywhere the name is set as text.

**The logo is the only exception.** The wordmark draws KOOS-AYO and the two
overlapping O's are the whole idea of the mark, so it keeps its own
letterforms. `tests/naming.test.ts` fails the build on `KOOS` anywhere else.

**The survey follows the rule too, and that cost nothing.** Its privacy box
bullet now reads "the KooS research team".

I first held this back, on the grounds that respondents had already answered
under the old wording and changing respondent-facing text mid-collection
invalidates comparison. That was wrong, and the repository already said so:
`build_jira_csv.py` records this exact bullet as **"helper copy in the privacy
box, not the instrument. No question, option or the thank-you text moved"**, and
it was rewritten once before on that basis, when the public results page was
added. The instrument rule protects questions, options and the thank-you text,
and none of those contain the product name at all.

So **the instrument did not move**, and no comparison is affected. The naming
test now carries one exemption, `wordmark.tsx`, instead of two, and asserts
positively that the study title and the eyebrow are unchanged. `intro.eyebrow`
keeps `KOOS-AYO`, because that is the wordmark.

