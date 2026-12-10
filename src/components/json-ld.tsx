/**
 * Safe Schema.org JSON-LD script injector.
 *
 * Escapes `<` to `\u003c` so serialized JSON can never break out of the
 * surrounding script tag.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  const safeJson = JSON.stringify(data).replace(/</g, '\\u003c')
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  )
}
