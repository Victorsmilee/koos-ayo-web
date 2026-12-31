# Typography

**Montserrat, everywhere.** Product Owner decision, 9 Dec 2026. Self-hosted by
`next/font`, so no request reaches Google, no third-party connection is made
from a visitor's browser, and there is no layout shift.

**Inter has not left, and must not.** `wordmark.tsx` draws the logo as live
`<text>` against Inter's metrics, and `logo/font-dependency-test.png` records
what happens without it: the letters move, the geometry does not, and the word
breaks. Inter is still loaded, and the wordmark names it inline so no change to
the body font can reach it. It is available as the `font-mark` utility and has
no other use. Remove it only by converting the wordmark to outlines first.

Fraunces is unchanged: headings and question text, nothing else.

**What changed and why.** Inter was chosen for neutrality. The site is now a
public brand rather than a survey, and Montserrat's wider forms and geometric
capitals carry a heading at 48px in a way Inter does not. The trade is a
slightly wider line at the same size, which the 640px prose cap absorbs.

## The scale

Audit F-55, 30 Dec 2026: this table named a "Page title" role at 32px mobile /
48px desktop, and nothing on either site rendered that pair. The app's
in-product page title is one size, 28px on every screen (Product Owner
decision, `apps/app/tailwind.config.ts`'s `page-title` token, `requirements.md`
row 9.7): pages used to carry the same kind of heading at 30px on a phone and
36 or 48px on a desktop, a different size depending on screen width for no
reason tied to the content, and 28px everywhere replaced that. This site's own
hero headings (the home page, a guide, the privacy summary) are a different,
larger display role with no single fixed size: each is tuned to its own
layout, which is why no component here reads this table's old numbers either.
The row below states the app's actual page-title size, the one value both
`requirements.md` and this table can now agree on; a large marketing hero is
sized in its own component, not from this row.

| Role | Weight / size | Tracking |
|---|---|---|
| Page title (in-product) | 700 · 28px, every screen | `-0.02em` |
| Section heading | 700 · 24px / 30px | `-0.02em` |
| Eyebrow | 600 · 12px · UPPERCASE · `accent` | `+0.08em` |
| Question text | 600 · 17px | `-0.01em` |
| Option label | 400 · 16px | normal |
| Helper / optional | 400 · 14px · `muted` | normal |
| Button | 600 · 16px | normal |

**16px is the floor for anything tappable.** A 36-question survey on a phone
lives or dies on the option labels; nothing smaller than 16px gets a tap target.

## Why Lora went and Fraunces stayed
The first pass paired Lora with Inter. It read calm and editorial, and soft, and
Lora was dropped. Fraunces is the one serif left, for headings and question text
only. Everything a person taps or reads at length is Montserrat.

## Eyebrows do real work
The uppercase kicker above each heading is not decoration. It gives every section
a visible starting edge, which is much of why a structured page reads as
structured rather than as a wall of text.

## In the logo
The wordmark uses Inter Bold, but as **outlines** in any file that leaves this
repo, see `../logo/README.md`. Inside the app it stays live text, because Inter
is already loaded there and live text keeps the mark themeable and accessible.
