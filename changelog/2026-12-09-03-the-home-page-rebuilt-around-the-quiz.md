### The home page, rebuilt around the quiz
Nine sections instead of six, and all of them point at one thing: starting the
quiz at `/your-pattern`. The old page sent people to the research survey, which
is being retired. Hero, the feeling the page has to name, the quiz pitch, the
loop, why this is not a chatbot, privacy, what KooS is not, and a last ask.

**The hero headline is the first split test.** Promise led ("Learn how your
relationship actually works") against problem led ("It is not the argument. It
is the next thirty seconds."). The variant is read from the cookie on the
server, so the headline is correct in the first byte and does not flicker from
one version to the other while the page loads. Only the buttons run in the
browser, because only the buttons report a click.

**Photographs, and an honest gap where they are not.** The brand direction
changed on 9 Dec to real photography of couples, so `src/lib/photos.ts` names
every photograph the site expects together with its alt text. No files are
committed yet: while a file is missing, `<Figure>` draws a warm block naming
the subject, which is honest about what is missing instead of showing a broken
image. Placeholders were generated to settle the layout and are listed in
`public/photos/README.md`; licensed photography replaces them before launch.

**A menu item can no longer point at a page that does not exist.** The
navigation landed before the pages it lists, so `/how-it-works`, `/about`,
`/research`, `/terms` and `/contact` were in the header and the footer and all
returned 404. Each entry now carries `live` or `planned`, only live entries
render, and a test fails the build both ways: a live entry with no route, and a
route that exists while its entry is still marked planned. The second is the
quieter mistake, because the page ships and nobody can reach it.

**Nothing in the copy states a number.** The question count comes from
`lib/quiz.ts` and the quiz link from `lib/nav.ts`, because the quiz is going
from eight questions to twelve and a number typed into marketing copy becomes
wrong on the day that lands, with nothing failing.

The instrument did not move.

