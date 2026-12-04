import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { AlertCircle, type LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value?: number | string
  icon: LucideIcon
  isLoading: boolean
  isError: boolean
  errorMessage?: string
  onRetry?: () => void
}

export function StatCard({
  title,
  value,
  icon: Icon,
  isLoading,
  isError,
  errorMessage,
  onRetry,
}: StatCardProps) {
  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
        <CardTitle className='text-sm font-medium'>{title}</CardTitle>
        <Icon className='size-4 text-muted-foreground' />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <Skeleton className='h-8 w-20' />
        ) : isError ? (
          <div className='space-y-2'>
            <Alert variant='destructive'>
              <AlertCircle className='size-4' />
              <AlertDescription className='text-xs'>
                {errorMessage || 'فشل في تحميل البيانات'}
              </AlertDescription>
            </Alert>
            {onRetry && (
              <Button
                variant='outline'
                size='sm'
                onClick={onRetry}
                className='w-full'
              >
                إعادة المحاولة
              </Button>
            )}
          </div>
        ) : (
          <div className='text-2xl font-bold'>{value ?? 0}</div>
        )}
      </CardContent>
    </Card>
  )
}
