import { Navigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { BookingSuccessContent } from '@/shared/components/feedback/booking-success-content'
import { useEventDesignStore } from '../store/event-design-store'

export function EventDesignSuccessPage() {
  const { t } = useTranslation('common')
  const bookingId = useEventDesignStore((state) => state.completedBookingId)

  if (!bookingId) {
    return <Navigate replace to={PUBLIC_ROUTES.eventDesign} />
  }

  return (
    <BookingSuccessContent
      reference={t('events.design.flow.success.reference', { id: bookingId })}
    />
  )
}
