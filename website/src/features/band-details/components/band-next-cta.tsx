import { Link } from 'react-router'

interface BandNextCtaProps {
  className?: string
  disabled?: boolean
  label: string
  onClick?: () => void
  to?: string
}

const buttonClassName =
  'inline-flex min-h-[59px] min-w-[190px] items-center justify-center gap-8 rounded-full bg-[#1AA7A1] px-8 text-[13px] font-bold text-white shadow-[0_12px_25px_rgba(26,167,161,0.24)] transition-colors hover:bg-[#17938e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1] disabled:cursor-not-allowed disabled:opacity-60'

function BandNextCtaContent({ label }: { label: string }) {
  return (
    <div className='flex items-center justify-center gap-4'>
      <p className='text-[20px]'>{label}</p>
      <span className="flex size-[41px] items-center justify-center rounded-full  ">
        <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
          <path
            d="M15 6 9 12l6 6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </span>
    </div>
  )
}

export function BandNextCta({
  className: wrapperClassName = 'justify-start',
  disabled = false,
  label,
  onClick,
  to,
}: BandNextCtaProps) {
  return (
    <div className={`flex ${wrapperClassName}`}>
      {to ? (
        <Link className={buttonClassName} to={to}>
          <BandNextCtaContent label={label} />
        </Link>
      ) : (
        <button className={buttonClassName} disabled={disabled} onClick={onClick} type="button">
          <BandNextCtaContent label={label} />
        </button>
      )}
    </div>
  )
}
