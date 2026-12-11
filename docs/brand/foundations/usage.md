# Usage

## The marks
**Wordmark**, `../logo/07-wordmark-koos-ayo-joy.outlined.svg`
The two O's of KOOS overlap (*koos*, together; the lens is the space they share);
the O of AYO carries a halo (*ayo*, joy).

**Short form**, `../logo/06-wordmark-koos-short.outlined.svg`
KOOS alone, for in-product use. KOOS is the product name (Brief v2, D6);
KOOS-AYO is the company.

**App icon and favicon**, The Pause. Two circles with a deliberate gap; the
negative space is the Reaction Interrupt.

## Clear space and minimum size
- **Clear space:** the height of the O on all four sides. Nothing intrudes.
- **Wordmark minimum:** 120px wide on screen, 24mm in print. In print, use the
  short form below that. **The threshold is rendered width, not viewport
  width.** Until 11 Dec 2026 the app dropped the rays below the `sm`
  breakpoint, so every phone lost them, even though the header mark measures
  124px and the footer mark 132px at 390px exactly as they do at 1440px. The
  wordmark is now identical at every screen size, and the way to keep it over
  the minimum is `width`, which `e2e/ui.spec.ts` measures on a real render.
- **Honouring that minimum in small type.** `<Wordmark>` sizes itself at 1.6em
  by default, so it scales with the text around it. That is an inline style and
  a Tailwind height class cannot beat it. In small type, pass `width` instead:
  the footer uses `width="128px"`, because at 14px the default lands the mark at
  99px, under the minimum. An end-to-end test measures the rendered width, since
  this is only visible once the page is drawn.
- **Icon minimum:** 16px, and only the small-size variant at that size,
  `09-favicon-pause-small.svg`. The standard icon loses its gap below 32px, and
  the gap is the entire idea.

## Which file to send
| Going where | Send |
|---|---|
| Printer, fabricator, agency, Figma, anywhere outside this repo | **`*.outlined.svg`** |
| Editing the wordmark | the plain `.svg`, then re-run `scripts/outline-wordmark.py` |
| The website | neither, `src/components/wordmark.tsx` is the live version |

## Do not

- **Do not rebuild the sun with a filled centre.** A solid counter stops the ring
  being a letter, the first version read as a gear and the word stopped saying
  AYO. The counter stays empty.
- **Do not recolour the lens.** The overlap is rose; that is the one place the
  accent appears in the mark.
- **Do not stretch, skew, rotate or add effects.** No shadows, no gradients, no
  outlines around the outline.
- **Do not place the wordmark on a busy background.** It is a hairline mark; it
  needs a flat field.
- **Do not use rose for body text** (3.9:1, fails). Display sizes only.
- **Do not send the live-text `.svg`** to anyone without Inter installed. The
  letters move, the geometry does not, and the word breaks. See
  `../logo/font-dependency-test.png`.

## Imagery
**Photography of real couples, from 9 Dec 2026.** Product Owner decision, and a
reversal: this guide previously ruled photography out entirely. The argument
against it was that a beaming pair on a beach says "we will make you happy"
while KooS says "we will help you handle the hard bit." That argument still
holds against *bad* photography. It does not hold against the category, and
people connect to faces.

**What to use:**

- Real couples, warm and unposed. Black and white skin, and mixed couples,
  across the set rather than one token frame.
- With children and without. Not every relationship has them and not every
  reader wants to be told theirs should.
- A range of ages. The survey's respondents are not all twenty-five.
- Quiet moments as well as happy ones. A couple talking, sitting together,
  one listening. Joy is half the brand; the other half is the hard bit.

**What to avoid:**

- Anyone laughing directly at the camera. That is the stock cliché, and it is
  the one thing that will make this look bought rather than chosen.
- Perfect kitchens, white linen, soft focus everything. Aspirational staging
  makes a reader mid-argument feel sold to.
- Staged conflict. A posed row is worse than no picture.

**The test is unchanged: would someone mid-argument feel spoken to, or sold
to?** It now has to be passed by a photograph rather than avoided.

**Still nothing on the survey or quiz routes.** Illustration and photography
there compete with the question, which is the only thing on the screen that
matters. The marks and white space carry those pages.

**Every image goes through `<Figure>`.** It fixes the aspect ratio before the
bytes arrive so nothing shifts, requires alt text in the type, passes `sizes`
so a phone is not served a desktop file, and lazy-loads everything that is not
above the fold.
