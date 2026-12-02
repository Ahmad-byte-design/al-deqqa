import clx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'
import { buttonVariantClasses, type ButtonVariant } from './button-variants'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Semantic style from the Figma button set. */
  variant?: ButtonVariant
}

/** Global action button. Use `LinkButton` for internal navigation. */
export function Button({
  variant = 'primary',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clx(buttonVariantClasses[variant], className)}
      type={type}
    />
  )
}
