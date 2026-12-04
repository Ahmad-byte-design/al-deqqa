import { z } from 'zod'

const envSchema = z.object({
  // Accept both relative paths (/api/v1) and absolute URLs (https://...)
  // Relative paths are used in development with Vite proxy
  // Absolute URLs are used in production
  VITE_API_BASE_URL: z
    .string()
    .refine(
      (val) => val.startsWith('/') || z.string().url().safeParse(val).success,
      {
        message: 'Must be a relative path starting with / or a valid URL',
      }
    )
    .default('/api/v1'),
})

export const env = envSchema.parse(import.meta.env)
