import type { ReactNode } from 'react'
import { SectionTitle } from '@/shared/components/section-title'

interface SectionHeadingProps {
  id: string
  children: ReactNode
}

/** Centred heading with paired decorative lines. */
export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center justify-center gap-5">
      <div
        aria-hidden="true"
        className="h-px w-12 bg-brand sm:w-[92px]"
      />

      <SectionTitle
        className="text-center text-xl font-normal text-brand sm:text-2xl"
        id={id}
      >
        {children}
      </SectionTitle>

      <div
        aria-hidden="true"
        className="h-px w-12 bg-brand sm:w-[92px]"
      />
    </div>
  )
}
 