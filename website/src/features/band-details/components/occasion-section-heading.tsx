import type { ReactNode } from 'react'

interface OccasionSectionHeadingProps {
  action?: ReactNode
  description: string
  icon: ReactNode
  title: string
  titleId: string
}

export function OccasionSectionHeading({
  action,
  description,
  icon,
  title,
  titleId,
}: OccasionSectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AA7A1]">
          {icon}
        </span>
        <div className="text-end">
          <h3
            className="text-[15px] font-extrabold leading-[22px] text-[#284E5B]"
            id={titleId}
          >
            {title}
          </h3>
          <p className="mt-0.5 text-[10px] leading-[15px] text-[#96A5AB]">{description}</p>
        </div>
      </div>
      {action}
    </div>
  )
}
