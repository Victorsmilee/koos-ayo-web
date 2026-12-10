'use client'

/**
 * A single selectable option.
 *
 * The real <input> stays in the DOM as `sr-only`, visually hidden but still
 * focusable and in the accessibility tree. The visible radio or checkbox is
 * custom-drawn so every browser renders the exact same crisp control.
 */
export default function OptionRow({
  id,
  name,
  label,
  multiple,
  checked,
  disabled = false,
  onToggle,
}: {
  id: string
  name: string
  label: string
  multiple: boolean
  checked: boolean
  disabled?: boolean
  onToggle: () => void
}) {
  return (
    <label
      htmlFor={id}
      className={[
        'relative flex min-h-[54px] items-center gap-3.5 rounded-koos border px-4 py-3.5 text-base',
        'transition-[background-color,border-color,box-shadow,transform] duration-150 ease-koos',
        'has-[:focus-visible]:outline has-[:focus-visible]:outline-2',
        'has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
        checked
          ? 'border-accent bg-accent-soft shadow-[0_0_0_1px_var(--koos-accent)]'
          : 'border-line bg-raised shadow-koos-card hover:border-line-strong hover:bg-surface',
        disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer active:scale-[0.995]',
      ].join(' ')}
    >
      <input
        id={id}
        name={name}
        type={multiple ? 'checkbox' : 'radio'}
        value={label}
        checked={checked}
        disabled={disabled}
        onChange={onToggle}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className={[
          'grid h-5 w-5 shrink-0 place-items-center border-2 transition-colors duration-150',
          multiple ? 'rounded-[6px]' : 'rounded-full',
          checked ? 'border-accent bg-accent' : 'border-control-line bg-transparent',
        ].join(' ')}
      >
        {checked &&
          (multiple ? (
            <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none">
              <path
                d="M2.5 6.2l2.3 2.3 4.7-4.9"
                stroke="var(--koos-on-accent)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <span className="h-2 w-2 rounded-full bg-on-accent" />
          ))}
      </span>

      <span className={checked ? 'font-medium text-ink' : 'text-ink'}>{label}</span>
    </label>
  )
}
