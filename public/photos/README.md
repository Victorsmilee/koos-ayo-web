# Photographs

Five AI generated placeholders are committed here, and `src` is set on every
entry. They are not licensed stock, and the Product Owner's decision stands:
licensed photography replaces them before launch.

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

## How wide a photograph has to be

**Product Owner rule, 10 Dec 2026.** At least **twice the widest slot the
photograph is rendered in**, which is the `sizes` attribute on its `<Figure>`.
Nothing more.

Twice, because a 2x screen asks for twice the CSS width and anything less is
upscaled. Nothing more, because Next.js re-encodes to WebP or AVIF at the width
actually served: a larger original costs repository size and build time and
gives the visitor nothing.

- A photograph in a `620px` column needs **1240px**. 1264 is enough.
- A photograph at `100vw` on a phone is the widest case: a 430px phone at 3x
  asks for **1290px**.
- The hero runs full-bleed on a desktop, which is why **1600px** is the number
  the set was generated at, and why it stays the default when a slot is not
  known in advance.

This rule is written down because "1600px wide" was carried for a month as a
bare number with no reason attached, which is how it came to be treated as
optional. `pause.jpg`, `reconnection.jpg` and `reflection.jpg` are 1264 x 848:
they sit in 620px columns, they clear the bar, and they were a deliberate
decision rather than a slip. Any photograph that moves into a wider slot is
regenerated at the width that slot needs.

## What the site expects

| File | Entry | Subject |
| --- | --- | --- |
| `hero-couple.jpg` | `heroCouple` | Couple at home, talking |
| `listening.jpg` | `listening` | One partner listening |
| `walking.jpg` | `walking` | Couple walking, laughing |
| `family.jpg` | `family` | Parents and child, laughing |
| `family-breakfast.jpg` | `familyBreakfast` | Parents and son at breakfast |
| `family-toddler.jpg` | `familyToddler` | Parents and toddler, cooking |
| `older.jpg` | `older` | Older couple, front steps |
| `pause.jpg` | `pause` | A quiet pause before replying |
| `reconnection.jpg` | `reconnection` | Quiet reconnection by the window |
| `reflection.jpg` | `reflection` | Private morning reflection |

## The placeholders

Generated on 9 Dec 2026 with Nano Banana 3 (`gemini-nano-banana-3`) from the
prompts below, at 3:2 and 2K, then resized to 1600px wide and saved as JPG
under 400KB each. They are AI generated and are not licensed stock, and they
are placeholders until licensed photography replaces them.

An earlier set was generated into Canva on the same day, before the files
could be committed here. Those are superseded by the files in this directory
and should not be used.

## Nobody appears twice

**Product Owner rule, 10 Dec 2026.** No person appears in two different
couples. The same woman beside two different men, or the same man beside two
different women, reads as one relationship ending and another starting, which
is the opposite of what this product is for.

It is easy to do by accident, because every prompt shares the same lens,
light and palette, and the model will happily return the same face twice.
`hero-couple.jpg` and `listening.jpg` shipped on 9 Dec with what read as the
same man, and `listening.jpg` was regenerated on 10 Dec to fix it.

So each prompt names what makes that person different: age, hair, build,
glasses. Those details are not decoration. They are the only thing keeping
the cast apart, and they are the first thing to check when a photograph is
regenerated.

## The prompts

Written 9 Dec 2026 so that the set looks art directed rather than assembled.
The repeated phrases are not padding: the same lens, the same light and the
same palette in every prompt are what make five separate images read as one
set. Change those together or not at all.

Ask for imperfection. "Natural skin texture", "unposed" and "not looking at
the camera" are the three phrases that keep a generated photograph from
looking like a stock photograph.

Generate at 2K, landscape 3:2, and save as JPG. Resize to 1600px wide, or to
whatever "How wide a photograph has to be" calls for if the slot is already
known, and keep each file under about 400KB before committing it.

### hero-couple.jpg

> A photorealistic candid photograph of a Black couple in their thirties at
> home in soft morning light, sitting close on a sofa, mid conversation, one
> listening to the other. Warm neutral tones, cream walls with a hint of soft
> purple in the shadows. Shot on an 85mm lens at f/2, shallow depth of field,
> natural skin texture, subtle film grain, honest and unposed, neither looking
> at the camera. Editorial lifestyle photography. No text, no watermarks, no
> logos.

### listening.jpg

> A photorealistic candid photograph of a couple at a kitchen table in the
> evening, a white woman in her thirties with dark hair speaking and a Black
> man in his forties listening carefully, leaning in, serious but gentle, two
> mugs between them. He has short locs tied back, wire framed glasses and is
> clean shaven. Warm lamplight from camera right, deep soft shadows, cream and
> muted purple palette. Shot on a 50mm lens at f/1.8, shallow depth of field,
> natural skin texture, subtle film grain, unposed, neither looking at the
> camera. Editorial lifestyle photography. No text, no watermarks, no logos.

### walking.jpg

> A photorealistic candid photograph of a mixed couple in their late twenties
> walking side by side on a quiet tree lined street, a Black woman and a white
> man, mid laugh, one turning toward the other. Late afternoon golden hour
> light, warm neutral palette with soft purple shadows. Shot on a 50mm lens at
> f/1.8, shallow depth of field, natural skin texture, subtle film grain,
> unposed, neither looking at the camera. Editorial lifestyle photography. No
> text, no watermarks, no logos.

### family.jpg

> A photorealistic candid photograph of a white couple in their mid thirties
> laughing together in a bright home kitchen with their young daughter sitting
> on the counter between them. Morning light through a window from camera
> left, warm cream and soft purple tones in the room. Shot on an 85mm lens at
> f/2, shallow depth of field, natural skin texture, subtle film grain, honest
> and unposed, nobody looking at the camera. Editorial lifestyle photography.
> No text, no watermarks, no logos.

### family-breakfast.jpg

> A photorealistic candid photograph of a Black couple in their early forties
> laughing together in a bright home kitchen with their young white son, about
> six, with red hair, sitting on the counter between them. The woman has short
> cropped natural hair and round tortoiseshell glasses; the man has a shaved
> head and a full greying beard and is heavier set. Morning light through a
> window from camera left, warm cream and soft purple tones in the room. Shot
> on an 85mm lens at f/2, shallow depth of field, natural skin texture, subtle
> film grain, honest and unposed, nobody looking at the camera. Editorial
> lifestyle photography. No text, no watermarks, no logos.

### family-toddler.jpg

> A photorealistic candid photograph of a couple in their late twenties
> laughing together in a bright home kitchen with their toddler sitting on the
> counter between them. The woman is Black with long box braids gathered back;
> the man is white with dark curly hair and a short dark beard and is slim.
> Morning light through a window from camera left, warm cream and soft purple
> tones in the room. Shot on an 85mm lens at f/2, shallow depth of field,
> natural skin texture, subtle film grain, honest and unposed, nobody looking
> at the camera. Editorial lifestyle photography. No text, no watermarks, no
> logos.

### older.jpg

> A photorealistic candid photograph of a couple in their sixties sitting
> close on the front steps of their home, a Black man and a Black woman,
> laughing quietly together, his hand resting over hers. Soft overcast
> diffused daylight, warm cream and muted purple tones. Shot on an 85mm lens
> at f/2.2, shallow depth of field, natural skin texture with visible lines
> and pores, subtle film grain, unposed, not looking at the camera. Editorial
> lifestyle photography. No text, no watermarks, no logos.

### If one comes back wrong

Edit it rather than regenerating. A new generation gives new faces, and the
set stops being a set. Nano Banana 3 can change one object or one area and
leave the rest alone, which is the whole reason to use it over a fresh prompt.
