/**
 * The editorial kicker that sits above a heading.
 */
export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-eyebrow text-accent">
      <span aria-hidden="true" className="h-px w-5 shrink-0 bg-accent/60" />
      <span>{children}</span>
    </p>
  )
}
