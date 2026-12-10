import Image from 'next/image'

/**
 * A photograph slot.
 *
 * Fixes the aspect ratio before bytes arrive so nothing shifts, requires
 * descriptive alt text in the type, passes responsive `sizes`, lazy-loads
 * below-the-fold images, and wraps every frame with a crisp inset hairline
 * ring so warm editorial photos sit cleanly against both light paper and dark
 * surfaces.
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
      className={`relative overflow-hidden rounded-koos-lg bg-accent-soft shadow-koos-media after:pointer-events-none after:absolute after:inset-0 after:rounded-koos-lg after:ring-1 after:ring-inset after:ring-ink/[0.08] ${className}`}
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
