import type { HTMLAttributes, ReactNode } from 'react'

interface SectionTitleProps
  extends Omit<HTMLAttributes<HTMLHeadingElement>, 'children'> {
  id: string
  children: ReactNode
}

/** One semantic heading primitive for every labelled section. */
export function SectionTitle({
  id,
  children,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <h2 className={className} id={id} {...props}>
      {children}
    </h2>
  )
}
