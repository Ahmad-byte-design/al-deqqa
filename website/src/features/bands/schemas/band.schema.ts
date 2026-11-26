import { z } from 'zod'

export const bandSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  genre: z.string().min(1),
  city: z.string().min(1),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  rating: z.number().min(0).max(5).optional(),
})

export const bandsListParamsSchema = z.object({
  search: z.string().optional(),
  genre: z.string().optional(),
  city: z.string().optional(),
  page: z.number().int().positive().optional(),
})

export type BandSchema = z.infer<typeof bandSchema>
export type BandsListParamsSchema = z.infer<typeof bandsListParamsSchema>
