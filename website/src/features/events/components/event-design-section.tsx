import type { ReactNode } from 'react'

interface EventDesignSectionProps {
  children: ReactNode
  headingId: string
  helper: string
  number: number
  title: string
}

/**
 * White section card for the event-designer wizard.
 */
export function EventDesignSection({
  children,
  headingId,
  helper,
  number,
  title,
}: EventDesignSectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-6 rounded-[20px] border border-[#E3E9EB] bg-white px-5 py-6 shadow-[0_8px_24px_rgba(27,62,73,0.03)] sm:px-[30px] sm:py-[30px]"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3 sm:gap-4">
          <span
            aria-hidden="true"
            className="flex size-[34px] shrink-0 items-center justify-center rounded-[11px] bg-[#EAF8F6] text-[13px] font-bold leading-5 text-[#229A97]"
          >
            {number}
          </span>
          <h2
            className="text-[22px] font-medium leading-[33px] text-[#245563]"
            id={headingId}
          >
            {title}
          </h2>
        </div>
        <p className="inline-flex w-fit items-center self-start rounded-full bg-[#F2F6F6] px-3 py-1.5 text-[11px] leading-4 text-[#74878F] sm:self-center">
          {helper}
        </p>
      </header>

      {children}
    </section>
  )
}
