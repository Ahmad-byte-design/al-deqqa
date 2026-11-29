import { createFileRoute } from '@tanstack/react-router'
import { BandDetails } from '@/features/bands/band-details'

export const Route = createFileRoute('/_authenticated/bands/$bandId/')({
  component: BandDetails,
})
