import { Link, type LinkProps } from 'react-router'
import { buttonVariantClasses, type ButtonVariant } from './button-variants'

interface LinkButtonProps extends Omit<LinkProps, 'className'> {
  variant?: ButtonVariant
  className?: string
}

/** Internal navigation styled as a button; use a real button for actions. */
export function LinkButton({
  variant = 'primary',
  className = '',
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={`${buttonVariantClasses[variant]} ${className}`.trim()}
      {...props}
    />
  )
}
