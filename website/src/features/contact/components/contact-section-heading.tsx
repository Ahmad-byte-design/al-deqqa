import type { ReactNode } from 'react'

interface ContactSectionHeadingProps {
  children: ReactNode
  id: string
}

/** Centred heading with the Figma hairlines on both sides. */
export function ContactSectionHeading({ children, id }: ContactSectionHeadingProps) {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-5">
      <span
        aria-hidden="true"
        className="h-px w-[min(110px,14vw)] shrink-0 bg-contact-line"
      />
      <h2
        className="min-w-0 text-center text-[clamp(1.375rem,2.4vw,1.875rem)] font-medium leading-[1.5] text-brand"
        id={id}
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="h-px w-[min(110px,14vw)] shrink-0 bg-contact-line"
      />
    </div>
  )
}
