### The AYO gap closed, and the photograph width rule says why
`AY` and the final `O` were 5.00 units apart in a 270-unit wordmark, while the
gap between the second `O` and the `S` of KOOS is 2.60. The gap inside the word
was as wide as the air around the separating dash, so `AYO` read as two things
rather than one. Measured in the browser against the real Inter Bold metrics
rather than guessed.

Matching the `O` to `S` gap was not enough, and the reason is the `Y`. A round
letter beside a diagonal one needs less air than beside a flat-sided one,
because the diagonal falls away from the curve and leaves a channel the metrics
do not see. The mark already has that joint once, where the `K` meets the first
`O` at -1.28, so the two were made to agree rather than invented: the AYO circle
and its six rays moved 7.4 units left and the gap is now -1.51. The viewBox
narrowed from 270 to 263 so the space did not simply move to the right-hand
side and leave the mark off centre where it is centred.
`docs/brand/logo/07-wordmark-koos-ayo-joy.svg` carries the identical geometry
and moved with it.

Both `.outlined.svg` variants were re-exported, and doing it uncovered why they
had never been right. `scripts/outline-wordmark.py` advanced the pen by each
glyph's own width and ignored the font's kerning, and Inter Bold kerns A
against Y by -161 units, which is the one pair this wordmark is built on. Every
outlined file the script had ever produced drew the Y about 3.5px right of
where the browser draws it: the letters were correct, the spacing was not, and
nobody could see it because those files are only opened off this repository.
The script now reads GPOS pair adjustments, unwrapping the extension lookups
Inter uses, and refuses to run against a font reporting no kerning at all. The
re-exported wordmark now renders pixel-identical to the live component with
Inter deliberately unavailable, checked by rendering both and differencing them:
39 pixels of 237,120 differ, all of it antialiasing on curves.

`tests/wordmark.test.ts` is new and fails the build if an outlined file and the
component disagree on the viewBox, the circles or the six joy rays. The outlined
files sat on stale geometry through two wordmark changes and nothing noticed,
which is the kind of silence a guard exists to end.

`public/photos/README.md` gained a rule for how wide a photograph has to be: at
least twice the widest slot it is rendered in, and nothing more. It had carried
"1600px wide" for a month as a bare number with no reason attached, which is how
it came to be treated as optional, and 1600 is the right answer only for the
full-bleed hero. `pause.jpg`, `reconnection.jpg` and `reflection.jpg` are
1264 x 848 and sit in 620px columns, which needs 1240px, so they clear the bar.
Writing the reason down turns that from an undocumented deviation into a
decision, and tells the next person what to do when a photograph moves into a
wider slot.

The instrument did not move.
