import clx from 'clsx'
import type { HTMLAttributes } from 'react'

export type BadgeVariant =
  | 'default'
  | 'muted'
  | 'success'
  | 'warning'
  | 'danger'
  | 'outline'

const badgeVariantClasses: Record<BadgeVariant, string> = {
  default: 'border-transparent bg-brand text-white',
  muted: 'border-transparent bg-surface text-text-muted',
  success: 'border-transparent bg-card-mint text-brand',
  warning: 'border-transparent bg-badge-cream text-brand',
  danger: 'border-transparent bg-banner-rose text-banner-plum',
  outline: 'border-border bg-transparent text-text',
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

/** Global compact status/label primitive. */
export function Badge({
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clx(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        badgeVariantClasses[variant],
        className,
      )}
      {...props}
    />
  )
}
