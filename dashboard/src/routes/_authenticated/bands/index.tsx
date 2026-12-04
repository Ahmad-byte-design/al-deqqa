import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { BandsListPage } from '@/features/bands/bands-list-page'

const bandsSearchSchema = z.object({
  search: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/bands/')({
  validateSearch: bandsSearchSchema,
  component: BandsListPage,
})
