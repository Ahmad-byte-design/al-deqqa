import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { Bookings } from '@/features/bookings'

const bookingsSearchSchema = z.object({
  page: z.number().int().positive().optional().catch(1),
  limit: z.number().int().positive().optional().catch(20),
  status: z.string().optional(),
  bandId: z.string().optional(),
  userId: z.string().optional(),
  fromDate: z.string().optional(),
  toDate: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/bookings/')({
  component: Bookings,
  validateSearch: bookingsSearchSchema,
})
