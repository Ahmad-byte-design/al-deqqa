import { forwardRef } from 'react'
import type { InputHTMLAttributes } from 'react'

export type InputProps = InputHTMLAttributes<HTMLInputElement>

/**
 * Global text-entry primitive.
 *
 * Feature components own their visual treatment and pass it through
 * `className`, so the same control can serve login, reservation, and profile
 * forms without carrying any feature-specific behavior.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ type = 'text', ...props }, ref) {
    return <input ref={ref} type={type} {...props} />
  },
)
