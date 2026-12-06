import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle } from 'lucide-react'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import type { DashboardBooking, BookingStatus } from '../types'

interface LatestBookingsProps {
  bookings?: DashboardBooking[]
  isLoading: boolean
  isError: boolean
  errorMessage?: string
  onRetry?: () => void
}

const statusLabels: Record<BookingStatus, string> = {
  pending: 'قيد الانتظار',
  awaiting_deposit: 'بانتظار الدفعة',
  confirmed: 'مؤكد',
  cancelled: 'ملغي',
  completed: 'مكتمل',
}

const statusVariants: Record<
  BookingStatus,
  'default' | 'secondary' | 'destructive' | 'outline'
> = {
  pending: 'secondary',
  awaiting_deposit: 'secondary',
  confirmed: 'default',
  cancelled: 'destructive',
  completed: 'outline',
}

export function LatestBookings({
  bookings,
  isLoading,
  isError,
  errorMessage,
  onRetry,
}: LatestBookingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>أحدث الحجوزات</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className='space-y-4'>
            {[...Array(5)].map((_, i) => (
              <div key={i} className='flex items-center justify-between'>
                <Skeleton className='h-16 w-full' />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className='space-y-2'>
            <Alert variant='destructive'>
              <AlertCircle className='size-4' />
              <AlertDescription>
                {errorMessage || 'فشل في تحميل الحجوزات'}
              </AlertDescription>
            </Alert>
            {onRetry && (
              <Button variant='outline' size='sm' onClick={onRetry}>
                إعادة المحاولة
              </Button>
            )}
          </div>
        ) : !bookings || bookings.length === 0 ? (
          <div className='flex min-h-[200px] items-center justify-center'>
            <p className='text-sm text-muted-foreground'>لا توجد حجوزات</p>
          </div>
        ) : (
          <div className='space-y-4'>
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className='flex flex-col gap-2 rounded-lg border p-4'
              >
                <div className='flex items-start justify-between'>
                  <div className='flex-1 space-y-1'>
                    <div className='flex items-center gap-2'>
                      <p className='text-sm font-medium'>
                        #{booking.id.slice(0, 8)}
                      </p>
                      <Badge
                        variant={statusVariants[booking.status]}
                        className='text-xs'
                      >
                        {statusLabels[booking.status]}
                      </Badge>
                    </div>
                    <div className='flex flex-col gap-1 text-xs text-muted-foreground'>
                      <p>
                        تاريخ الحدث:{' '}
                        {format(new Date(booking.eventDate), 'PPP', {
                          locale: ar,
                        })}
                      </p>
                      <p>
                        الوقت: {booking.startTime} - {booking.endTime}
                      </p>
                      <p>عدد الضيوف: {booking.guestCount}</p>
                    </div>
                  </div>
                  <div className='text-left'>
                    <p className='text-sm font-semibold'>
                      {booking.totalPrice.toLocaleString('ar-SA')} ر.س
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      {format(new Date(booking.createdAt), 'PP', { locale: ar })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
