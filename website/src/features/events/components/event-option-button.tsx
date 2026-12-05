import { AppImage } from '@/shared/components/app-image'
import { Check } from 'lucide-react'

interface IconOptionButtonProps {
  iconSrc: string
  label: string
  onSelect: () => void
  selected: boolean
}

/** Tall icon button used by the occasion and broad-style sections. */
export function IconOptionButton({
  iconSrc,
  label,
  onSelect,
  selected,
}: IconOptionButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={[
        'relative flex min-h-[112px] w-full flex-col items-center justify-center gap-3 rounded-2xl border px-4 py-4 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading',
        selected
          ? 'border-event-heading bg-event-heading text-white shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]'
          : 'border-event-option-border bg-white text-event-heading hover:border-event-heading/30 hover:bg-[#F8FBFA]',
      ].join(' ')}
      onClick={onSelect}
      type="button"
    >
      {selected ? (
        <span
          aria-hidden="true"
          className="absolute end-2 top-2 flex size-[18px] items-center justify-center rounded-full border border-white"
        >
          <Check className="size-3" strokeWidth={2.5} />
        </span>
      ) : null}
      <AppImage
        alt=""
        aria-hidden="true"
        className={[
          'size-11 object-contain transition-[filter] duration-150',
          selected ? 'brightness-0 invert' : '',
        ].join(' ')}
        height={54}
        src={iconSrc}
        width={54}
      />
      <span className="text-lg leading-7 font-medium">{label}</span>
    </button>
  )
}

interface TextOptionButtonProps {
  label: string
  onSelect: () => void
  selected: boolean
}

/** Compact text-only option used by the regional style groups. */
export function TextOptionButton({
  label,
  onSelect,
  selected,
}: TextOptionButtonProps) {
  return (
    <button
      aria-pressed={selected}
      className={[
        'flex min-h-14 w-full items-center justify-center rounded-2xl border px-4 py-[15.678px] text-center text-lg leading-7 font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading',
        selected
          ? 'border-event-heading bg-event-heading text-white shadow-[0px_1px_3px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]'
          : 'border-event-option-border bg-white text-event-heading hover:border-event-heading/30 hover:bg-[#F8FBFA]',
      ].join(' ')}
      onClick={onSelect}
      type="button"
    >
      {label}
    </button>
  )
}
