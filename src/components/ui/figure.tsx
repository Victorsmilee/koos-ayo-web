import Image from 'next/image'

/**
 * A photograph slot.
 *
 * WHY THIS EXISTS RATHER THAN BARE <Image>. The brand direction changed on
 * 9 Dec 2026 to use real photography of couples, and photography is the
 * easiest thing on a site to get wrong in ways that only show up later: a
 * 4MB hero on a phone, a missing alt attribute, a layout that jumps while the
 * image decodes, a portrait crop stretched into a landscape slot. This fixes
 * all four in one place.
 *
 * - `fill` with a fixed aspect ratio, so the box exists before the bytes do
 *   and nothing shifts
 * - `sizes` always passed, or Next serves a desktop-width file to a phone
 * - alt is REQUIRED by the type, and an empty string has to be written
 *   deliberately for a decorative image
 * - lazy by default, `priority` only for something above the fold
 *
 * NO IMAGES ARE COMMITTED YET. Until real photography is dropped into
 * `public/photos/`, this renders a warm placeholder with its intended subject
 * written across it, so the layout is honest about what is missing instead of
 * showing a grey box or, worse, a stock couple nobody approved.
 */
export default function Figure({
  src,
  alt,
  subject,
  ratio = '4 / 3',
  priority = false,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
}: {
  /** Omit until a real photograph exists. */
  src?: string
  /** What someone who cannot see it needs to know. '' only if decorative. */
  alt: string
  /** Shown on the placeholder, so the gap names itself. */
  subject?: string
  ratio?: string
  priority?: boolean
  className?: string
  sizes?: string
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-koos bg-accent-soft ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full w-full items-center justify-center p-6 text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-eyebrow text-accent">
            {subject ?? 'Photography'}
          </span>
        </div>
      )}
    </div>
  )
}
