import { z } from 'zod'

export interface EventType {
  id: string
  name: string
  createdAt: string
  updatedAt: string
}

export const eventTypeNameSchema = z
  .string({ error: 'اسم المناسبة مطلوب' })
  .trim()
  .min(1, 'يرجى إدخال اسم المناسبة')
  .max(100, 'يجب ألا يتجاوز اسم المناسبة 100 حرف')

export const eventTypeFormSchema = z.object({
  name: eventTypeNameSchema,
})

export type EventTypeFormValues = z.infer<typeof eventTypeFormSchema>
