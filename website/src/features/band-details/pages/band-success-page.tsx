import { useParams } from 'react-router'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { BookingSuccessContent } from '@/shared/components/feedback/booking-success-content'
import { useBandDetail } from '../hooks/use-band-detail'

/** Post-submit confirmation for the band booking wizard. */
export function BandSuccessPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const detail = useBandDetail(bandId)

  if (!detail) {
    return <NotFoundPage />
  }

  return <BookingSuccessContent />
}
