import clx from 'clsx'
import { Link, type LinkProps } from 'react-router'
import { syncButtonHoverOrigin } from './button-hover'
import { buttonVariantClasses, type ButtonVariant } from './button-variants'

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
