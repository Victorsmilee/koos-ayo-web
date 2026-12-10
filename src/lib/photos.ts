/**
 * The photographs the site uses, named in one place.
 *
 * WHY A MANIFEST RATHER THAN A PATH TYPED INTO EACH PAGE
 * Alt text is the part that rots. A photograph gets swapped for a better one,
 * the file keeps its name, and the alt text now describes a picture nobody can
 * see any more. Keeping the file and its description in the same object makes
 * replacing one without the other an obvious edit rather than an invisible
 * one.
 *
 * THESE ARE PLACEHOLDERS. They were generated on 9 Dec 2026 to settle the
 * layout, and the Product Owner's decision is that licensed photography
 * replaces them before launch. Until a file exists in `public/photos/`, `src`
 * stays undefined and `<Figure>` draws a warm block naming the subject, so the
 * page is honest about the gap instead of shipping a broken image.
 *
 * TO PUT A REAL PHOTOGRAPH IN: drop the file into `public/photos/` under the
 * name below, then set `src` on that entry. Nothing else changes.
 *
 * See `public/photos/README.md` for the Canva links to the generated versions.
 */

export type Photo = {
  /** Set once the file is in `public/photos/`. */
  src?: string
  /** What someone who cannot see it needs to know. */
  alt: string
  /** Drawn on the placeholder while `src` is missing. */
  subject: string
}

export const PHOTOS = {
  heroCouple: {
    src: '/photos/hero-couple.jpg',
    alt: 'A couple sitting close together on a sofa at home, talking and smiling.',
    subject: 'Couple at home, talking',
  },
  listening: {
    src: '/photos/listening.jpg',
    alt: 'Two partners at a kitchen table in the evening, one listening closely to the other.',
    subject: 'One partner listening',
  },
  walking: {
    src: '/photos/walking.jpg',
    alt: 'A couple laughing as they walk together along a tree lined street.',
    subject: 'Couple walking, laughing',
  },
  family: {
    src: '/photos/family.jpg',
    alt: 'Two parents laughing with their young daughter in a bright kitchen.',
    subject: 'Parents and child, laughing',
  },
  familyBreakfast: {
    src: '/photos/family-breakfast.jpg',
    alt: 'Two parents laughing with their young son at a kitchen counter over breakfast.',
    subject: 'Parents and son at breakfast',
  },
  familyToddler: {
    src: '/photos/family-toddler.jpg',
    alt: 'Two parents laughing with their toddler, who is sitting on the kitchen counter.',
    subject: 'Parents and toddler, cooking',
  },
  older: {
    src: '/photos/older.jpg',
    alt: 'An older couple sitting on their front steps, laughing quietly together.',
    subject: 'Older couple, front steps',
  },
  pause: {
    src: '/photos/pause.jpg',
    alt: 'A woman sitting alone at a wooden table in warm evening light, her phone face-down beside a ceramic mug as she takes a steady breath.',
    subject: 'A quiet pause before replying',
  },
  reconnection: {
    src: '/photos/reconnection.jpg',
    alt: 'A couple sitting side by side on a sunlit wooden window bench in quiet stillness after a long conversation.',
    subject: 'Quiet reconnection by the window',
  },
  reflection: {
    src: '/photos/reflection.jpg',
    alt: 'A man sitting calmly by a bright morning window with a cup of tea and a closed linen notebook, looking out in quiet reflection.',
    subject: 'Private morning reflection',
  },
} as const satisfies Record<string, Photo>

export type PhotoId = keyof typeof PHOTOS
