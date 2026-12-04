import { z } from 'zod'

export const isJsonObject = (
  value: unknown
): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value)

const optionalNonNegativeNumber = (message: string) =>
  z
    .string()
    .refine(
      (value) =>
        value === '' || (Number.isFinite(Number(value)) && Number(value) >= 0),
      message
    )

const requiredNonNegativeNumber = (message: string) =>
  z
    .string()
    .refine(
      (value) =>
        value.trim() !== '' &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0,
      message
    )

export const bandFormSchema = z.object({
  name: z
    .string()
    .min(2, 'يجب أن يتكون الاسم من 2 حرف على الأقل')
    .max(150, 'الحد الأقصى 150 حرف'),
  description: z.string().optional(),
  bandType: z.string().min(1, 'نوع الفرقة مطلوب').max(50, 'الحد الأقصى 50 حرف'),
  basePrice: optionalNonNegativeNumber('السعر يجب أن يكون موجب أو صفر'),
  bandComposition: z.string().optional(),
  memberCount: z
    .string()
    .refine(
      (value) =>
        value === '' ||
        (Number.isInteger(Number(value)) &&
          Number(value) >= 1 &&
          Number(value) <= 100),
      'يجب أن يكون العدد بين 1 و100 عضو'
    ),
  properties: z
    .string()
    .optional()
    .superRefine((value, context) => {
      if (!value?.trim()) return undefined

      try {
        const parsed: unknown = JSON.parse(value)
        if (!isJsonObject(parsed)) {
          context.addIssue({
            code: 'custom',
            message: 'يجب إدخال كائن JSON وليس مصفوفة أو قيمة أخرى',
          })
        }
      } catch {
        context.addIssue({ code: 'custom', message: 'تنسيق JSON غير صحيح' })
      }
    }),
  media: z
    .array(
      z.object({
        mediaUrl: z.string(),
        mediaType: z.enum(['image', 'video']),
      })
    )
    .optional(),
  songs: z
    .array(
      z.object({
        title: z
          .string()
          .min(1, 'عنوان الأغنية مطلوب')
          .max(200, 'الحد الأقصى 200 حرف'),
      })
    )
    .optional(),
  packages: z
    .array(
      z.object({
        name: z
          .string()
          .min(1, 'اسم الباقة مطلوب')
          .max(150, 'الحد الأقصى 150 حرف'),
        description: z.string().optional(),
        price: requiredNonNegativeNumber('السعر يجب أن يكون موجب أو صفر'),
        durationMinutes: z
          .string()
          .refine(
            (value) => Number.isInteger(Number(value)) && Number(value) >= 1,
            'المدة يجب أن تكون دقيقة واحدة على الأقل'
          ),
        includedSongsCount: z
          .string()
          .refine(
            (value) => Number.isInteger(Number(value)) && Number(value) >= 0,
            'العدد يجب أن يكون موجب أو صفر'
          ),
        isActive: z.boolean().optional(),
      })
    )
    .optional(),
  addons: z
    .array(
      z.object({
        name: z
          .string()
          .min(1, 'اسم الإضافة مطلوب')
          .max(150, 'الحد الأقصى 150 حرف'),
        description: z.string().optional(),
        price: requiredNonNegativeNumber('السعر يجب أن يكون موجب أو صفر'),
      })
    )
    .optional(),
  contacts: z
    .array(
      z.object({
        contactType: z
          .string()
          .min(1, 'نوع التواصل مطلوب')
          .max(50, 'الحد الأقصى 50 حرف'),
        contactValue: z
          .string()
          .min(1, 'قيمة التواصل مطلوبة')
          .max(255, 'الحد الأقصى 255 حرف'),
      })
    )
    .optional(),
})

export type BandFormValues = z.infer<typeof bandFormSchema>
