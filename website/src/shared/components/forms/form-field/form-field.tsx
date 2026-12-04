import clx from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

/** Layout wrapper that groups a label, control, description, and error. */
export function FormField({
  children,
  className,
  ...props
}: FormFieldProps) {
  return (
    <div className={clx('flex flex-col', className)} {...props}>
      {children}
    </div>
  )
}
