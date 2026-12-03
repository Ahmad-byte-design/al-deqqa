import clx from 'clsx'
import type { ButtonHTMLAttributes } from 'react'
import { syncButtonHoverOrigin } from './button-hover'
import { buttonVariantClasses, type ButtonVariant } from './button-variants'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Semantic style from the Figma button set. */
  variant?: ButtonVariant
}

/** Global action button. Use `LinkButton` for internal navigation. */
export function Button({
  variant = 'primary',
  className,
  onMouseMove,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={clx('btn', buttonVariantClasses[variant], className)}
      onMouseMove={(event) => {
        syncButtonHoverOrigin(event)
        onMouseMove?.(event)
      }}
      type={type}
    />
  )
}
