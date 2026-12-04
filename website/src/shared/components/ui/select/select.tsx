import clx from 'clsx'
import { forwardRef } from 'react'
import type { ReactNode, SelectHTMLAttributes } from 'react'

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Optional decorative indicator rendered over the native control. */
  indicator?: ReactNode
  /** Wrapper class used when an indicator is provided. */
  containerClassName?: string
}

/** Global select primitive that keeps the native control accessible. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { children, className, containerClassName, indicator, ...props },
    ref,
  ) {
    const select = (
      <select ref={ref} className={className} {...props}>
        {children}
      </select>
    )

    if (!indicator) return select

    return (
      <span
        className={clx('relative inline-flex w-full', containerClassName)}
      >
        {select}
        {indicator}
      </span>
    )
  },
)
