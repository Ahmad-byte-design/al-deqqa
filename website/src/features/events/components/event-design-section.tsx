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
      className="flex w-full flex-col gap-6 rounded-[24px] border border-[#EAF0ED] bg-white p-6 shadow-[0_10px_35px_rgba(40,79,89,0.01)] sm:p-7"
    >
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-[16px] bg-[#EAF7F4] text-[14px] font-bold leading-5 text-[#13AAA6]"
          >
            {number}
          </span>
          <div className="min-w-0">
            <h2
              className="text-[18px] font-bold leading-7 text-[#214D5D]"
              id={headingId}
            >
              {title}
            </h2>
            <p className="mt-1 text-[14px] leading-5 text-[#85979E]">{helper}</p>
          </div>
        </div>
      </header>

      {children}
    </section>
  )
}
