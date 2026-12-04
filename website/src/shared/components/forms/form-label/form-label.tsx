import clx from 'clsx'
import type { LabelHTMLAttributes, ReactNode } from 'react'

export interface FormLabelProps
  extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode
  /** Visually hides the label while keeping it available to assistive tech. */
  srOnly?: boolean
}

/** Label primitive shared by every form system. */
export function FormLabel({
  children,
  className,
  srOnly = false,
  ...props
}: FormLabelProps) {
  return (
    <label
      className={clx(
        srOnly ? 'sr-only' : 'block text-sm font-medium text-text',
        className,
      )}
      {...props}
    >
      {children}
    </label>
  )
}
