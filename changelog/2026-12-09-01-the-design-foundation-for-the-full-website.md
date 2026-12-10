### The design foundation for the full website
The site is becoming a real public brand rather than a survey with a homepage
attached. This is the groundwork: the pieces every page after it needs.

**Montserrat replaces Inter as the voice of the site.** Product Owner decision.
**Inter does not leave**, and must not: `wordmark.tsx` draws the logo as live
`<text>` against Inter's metrics, and `logo/font-dependency-test.png` records
the word breaking without it. The wordmark names Inter inline so no change to
the body font can reach it, and a test asserts that.

**Photography is allowed, reversing a rule in this guide.** It said no stock
photography of smiling couples, on the argument that a beaming pair on a beach
undercuts a product about the hard bit. The argument holds against bad
photography, not against the category. The guide now says what to use (real
couples, black and white skin, mixed couples, with children and without, a
range of ages, quiet moments as well as happy ones) and what to avoid (laughing
at the camera, aspirational staging, posed conflict). The test is unchanged:
would someone mid-argument feel spoken to, or sold to. **Still nothing on the
survey or quiz routes**, where an image competes with the question.

**`<Figure>` is the only way an image reaches the page.** It fixes the aspect
ratio before the bytes arrive so nothing shifts, requires alt text in the type,
passes `sizes` so a phone is not served a desktop file, and lazy-loads anything
not above the fold. No photographs are committed yet, so it renders a warm
placeholder naming its intended subject rather than a grey box.

**A real mobile menu.** A `<dialog>`, not a div with a z-index, so the browser
traps focus, closes on Escape and makes the page behind it inert. The quiz
button is pinned at the bottom where a thumb is.

**Navigation is defined once** in `lib/nav.ts`, read by the header, the footer
and later the sitemap. `/results` existed, was linked from the footer, and was
missing from every written list of routes; one source stops that recurring.

**A guard borrowed from the SprintHelm system: `check-claims.py`.** It fails
the build when the site claims a capability that is not built, which is the
exact failure mode brief section 17 is meant to prevent. It took two rounds to
make honest. It first flagged "it won't diagnose you" as a diagnosis claim,
because it could not see negation; then it flagged "No app can guarantee a
relationship" because JSX had wrapped the line and the splitter tore the
sentence in half, leaving "guarantee a relationship." on its own. Both fixed,
and it was checked against a real claim to confirm it still bites.

**The e2e browser path is no longer written down.** The config finds the
container's chromium itself. The old path named a version, the container was
rebuilt, and every spec failed against a path that read like a fact in
`CLAUDE.md`.

Two regressions this introduced and fixed: a sticky marketing header squeezed
the survey between two fixed bars, so it is opt-out and the survey opts out;
and the footer rewrite moved the wordmark out of the legal band, which both
broke a test and ignored the Product Owner's instruction that the logo sits
beside the copyright.

The instrument did not move.

