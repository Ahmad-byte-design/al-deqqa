import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { BandsListPage } from '@/features/bands/bands-list-page'

const bandsSearchSchema = z.object({
  page: z.number().int().positive().optional().catch(1),
  limit: z.number().int().positive().max(100).optional().catch(20),
  search: z.string().optional(),
  genreId: z.string().uuid().optional(),
})

export const Route = createFileRoute('/_authenticated/bands/')({
  validateSearch: bandsSearchSchema,
  component: BandsListPage,
})
