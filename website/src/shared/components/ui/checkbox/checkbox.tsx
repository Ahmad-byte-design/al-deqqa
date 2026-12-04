import clx from 'clsx'
import { forwardRef } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * Optional decorative mark rendered next to the native control. The input
   * receives the `peer` class from the caller so the mark can react to state.
   */
  indicator?: ReactNode
  /** Wrapper class used when an indicator is provided. */
  containerClassName?: string
}

/** Global checkbox primitive with an optional custom indicator. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ className, containerClassName, indicator, ...props }, ref) {
    const input = (
      <input ref={ref} className={className} type="checkbox" {...props} />
    )

    if (!indicator) return input

    return (
      <span
        className={clx('relative inline-flex shrink-0', containerClassName)}
      >
        {input}
        {indicator}
      </span>
    )
  },
)
