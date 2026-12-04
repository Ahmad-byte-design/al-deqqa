import clx from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

export interface FormDescriptionProps
  extends Omit<HTMLAttributes<HTMLParagraphElement>, 'id'> {
  /** The id referenced by the control's `aria-describedby`. */
  id: string
  children: ReactNode
}

/** Supporting helper text for a form control. */
export function FormDescription({
  id,
  children,
  className,
  ...props
}: FormDescriptionProps) {
  return (
    <p
      className={clx('mt-1 text-xs text-text-muted', className)}
      id={id}
      {...props}
    >
      {children}
    </p>
  )
}
