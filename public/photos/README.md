# Photographs

Empty on purpose. Nothing in here is committed yet.

`src/lib/photos.ts` lists every photograph the site expects, with the alt text
that goes with it. While a file is missing, `<Figure>` draws a warm block
naming the subject, so a missing photograph looks deliberate rather than
broken.

## Putting a real photograph in

1. Save the file here under the name in the table below.
2. Set `src` on that entry in `src/lib/photos.ts`.
3. Check the alt text still describes the picture. It is the first thing that
   goes stale when a photograph is replaced.

Keep each file under about 400KB. `<Figure>` serves a phone-sized version, but
it cannot shrink a 6MB original below what the network has to carry once.

## What the site expects

| File | Entry | Subject |
| --- | --- | --- |
| `hero-couple.jpg` | `heroCouple` | Couple at home, talking |
| `listening.jpg` | `listening` | One partner listening |
| `walking.jpg` | `walking` | Couple walking, laughing |
| `family.jpg` | `family` | Parents and child, laughing |
| `older.jpg` | `older` | Older couple, front steps |

## The placeholders

Generated on 9 Dec 2026 while the layout was being built, to be replaced with
licensed photography. They are AI generated and are not licensed stock. They
live in Canva rather than in this repository, because this session could not
reach the Canva host to download the full resolution files:

| Entry | Canva |
| --- | --- |
| `heroCouple` | https://www.canva.com/M/MAHdRP08d7c |
| `listening` | https://www.canva.com/M/MAHdRhWvA7Y |
| `walking` | https://www.canva.com/M/MAHdRuF7v10 |
| `older` | https://www.canva.com/M/MAHdRjb_KAw |
| `family` | https://www.canva.com/M/MAHdRq0oGqs |
