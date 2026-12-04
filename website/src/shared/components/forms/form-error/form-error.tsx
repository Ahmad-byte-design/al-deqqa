import clx from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

export interface FormErrorProps
  extends Omit<HTMLAttributes<HTMLParagraphElement>, 'id'> {
  /** The id referenced by the control's `aria-describedby`. */
  id: string
  /** Validation message; nothing renders when empty. */
  message?: ReactNode
}

/** Accessible inline validation message, independent of the schema library. */
export function FormError({
  id,
  message,
  className,
  ...props
}: FormErrorProps) {
  if (!message) return null

  return (
    <p
      className={clx('mt-1 text-xs font-medium text-price', className)}
      id={id}
      role="alert"
      {...props}
    >
      {message}
    </p>
  )
}
