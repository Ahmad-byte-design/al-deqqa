import type { ReactNode } from 'react'

interface EventDesignSectionProps {
  children: ReactNode
  headingId: string
  helper: string
  number: number
  title: string
}

/**
 * White section card from the event-designer frame. The numbered gradient
 * badge sits beside the heading and the helper text moves under it on mobile.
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
      className="flex w-full flex-col gap-6 rounded-[28px] border border-event-border bg-white px-5 py-7 shadow-[0px_7px_25px_rgba(106,81,53,0.02)] sm:px-9 sm:py-8"
    >
      <header className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <h2
          className="flex items-center gap-3 text-xl leading-7 font-medium text-event-heading"
          id={headingId}
        >
          {title}
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-[linear-gradient(180deg,#285967_0%,#3C8496_50%,#51B2C7_100%)] text-xl leading-7 font-medium text-white"
          >
            {number}
          </span>
        </h2>
        <p className="text-sm leading-5 font-normal text-[#777F80]">{helper}</p>
      </header>

      {children}
    </section>
  )
}
