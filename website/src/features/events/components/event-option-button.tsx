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
        'relative flex min-h-[120px] w-full flex-col items-center justify-center gap-3 rounded-[16px] border px-4 py-5 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]',
        selected
          ? 'border-[#229A97] bg-[#F3FBFA] shadow-[0_8px_20px_rgba(34,154,151,0.10)]'
          : 'border-[#E3E9EB] bg-white hover:border-[#B9D9D7] hover:bg-[#FAFDFD]',
      ].join(' ')}
      onClick={onSelect}
      type="button"
    >
      <span
        aria-hidden="true"
        className={[
          'absolute start-3 top-3 flex size-5 items-center justify-center rounded-full border transition-colors',
          selected
            ? 'border-[#229A97] bg-[#229A97] text-white'
            : 'border-[#CFDBDD] bg-white',
        ].join(' ')}
      >
        {selected ? <Check className="size-3" strokeWidth={2.5} /> : null}
      </span>
      <span
        aria-hidden="true"
        className={[
          'flex size-12 items-center justify-center rounded-[14px] transition-colors',
          selected ? 'bg-[#EAF8F6]' : 'bg-[#F5F8F8]',
        ].join(' ')}
      >
        <AppImage
          alt=""
          aria-hidden="true"
          className="size-7 object-contain"
          height={28}
          src={iconSrc}
          width={28}
        />
      </span>
      <span className="text-[16px] font-normal leading-6 text-[#245563]">{label}</span>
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
        'relative flex min-h-14 w-full items-center justify-center rounded-[16px] border px-4 py-4 text-center text-[16px] leading-6 font-normal transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]',
        selected
          ? 'border-[#229A97] bg-[#F3FBFA] text-[#245563] shadow-[0_8px_20px_rgba(34,154,151,0.10)]'
          : 'border-[#E3E9EB] bg-white text-[#245563] hover:border-[#B9D9D7] hover:bg-[#FAFDFD]',
      ].join(' ')}
      onClick={onSelect}
      type="button"
    >
      <span
        aria-hidden="true"
        className={[
          'absolute start-3 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full border transition-colors',
          selected
            ? 'border-[#229A97] bg-[#229A97] text-white'
            : 'border-[#CFDBDD] bg-white',
        ].join(' ')}
      >
        {selected ? <Check className="size-3" strokeWidth={2.5} /> : null}
      </span>
      {label}
    </button>
  )
}
