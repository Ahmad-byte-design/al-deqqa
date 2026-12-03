import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { BandDetailsPage } from '@/features/bands/band-details-page'

const bandDetailsSearchSchema = z.object({
  tab: z
    .enum(['overview', 'packages', 'addons', 'media', 'songs', 'reviews'])
    .optional()
    .catch(undefined),
})

export const Route = createFileRoute('/_authenticated/bands/$bandId/')({
  validateSearch: bandDetailsSearchSchema,
  component: BandDetailsPage,
})
