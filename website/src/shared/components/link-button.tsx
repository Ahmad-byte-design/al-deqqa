import clx from 'clsx'
import { Link, type LinkProps } from 'react-router'
import {
  buttonVariantClasses,
  syncButtonHoverOrigin,
  type ButtonVariant,
} from './ui/button'

interface LinkButtonProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant
  className?: string
}

/** Internal navigation styled as a button; use a real button for actions. */
export function LinkButton({
  variant = 'primary',
  className,
  onMouseMove,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={clx('btn', buttonVariantClasses[variant], className)}
      onMouseMove={(event) => {
        syncButtonHoverOrigin(event)
        onMouseMove?.(event)
      }}
      {...props}
    />
  )
}
