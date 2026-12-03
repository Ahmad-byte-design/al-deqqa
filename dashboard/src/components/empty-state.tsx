import { type LucideIcon } from 'lucide-react'

interface EmptyStateProps {
  icon?: LucideIcon
  title: string
  description?: string
  action?: React.ReactNode
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className='flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center'>
      {Icon && <Icon className='mb-4 size-12 text-muted-foreground' />}
      <h3 className='mb-2 text-lg font-semibold'>{title}</h3>
      {description && (
        <p className='text-sm text-muted-foreground'>{description}</p>
      )}
      {action && <div className='mt-4'>{action}</div>}
    </div>
  )
}
