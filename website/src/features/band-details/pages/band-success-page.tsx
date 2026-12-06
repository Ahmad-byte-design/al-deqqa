import { Navigate, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getBandDetailsRoute } from '@/app/router/routes'
import { apiNumber } from '@/shared/api'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { BookingSuccessContent } from '@/shared/components/feedback/booking-success-content'
import { useBookingDetail } from '@/shared/hooks/use-booking-detail'
import { formatBookingReference } from '@/shared/lib/booking'
import { BandDetailError, BandDetailLoading } from '../components/band-detail-status'
import { useBandDetailResult } from '../hooks/use-band-detail'

interface SuccessLocationState {
  bookingId?: string
}

/** Post-submit confirmation for the band booking wizard. */
export function BandSuccessPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const location = useLocation()
  const { i18n, t } = useTranslation('common')
  const { detail, isError, isLoading, refetch } = useBandDetailResult(bandId)
  const stateBookingId = (location.state as SuccessLocationState | null)?.bookingId
  const storedBookingId =
    typeof window !== 'undefined' && bandId
      ? sessionStorage.getItem(`lastBookingId:${bandId}`) ?? undefined
      : undefined
  const bookingId = stateBookingId ?? storedBookingId
  const { data: booking } = useBookingDetail(bookingId)
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const totalPrice = apiNumber(booking?.totalPrice)

  if (isLoading) {
    return <BandDetailLoading />
  }

  if (isError) {
    return <BandDetailError onRetry={refetch} />
  }

  if (!detail) {
    return <NotFoundPage />
  }

  if (!bookingId) {
    return <Navigate to={getBandDetailsRoute(detail.id)} replace />
  }

  const reference = booking
    ? `${t('bandDetails.success.reference')}: ${formatBookingReference(booking.id)}`
    : undefined
  const total =
    totalPrice !== null
      ? `${t('bandDetails.success.total')}: $${new Intl.NumberFormat(locale).format(totalPrice)}`
      : undefined

  return <BookingSuccessContent reference={reference} total={total} />
}
