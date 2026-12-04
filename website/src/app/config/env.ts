import { z } from 'zod'

const apiBaseUrlSchema = z
  .string()
  .min(1, 'VITE_API_BASE_URL is required')
  .refine(
    (value) => value.startsWith('/') || z.string().url().safeParse(value).success,
    'VITE_API_BASE_URL must be an absolute URL or a root-relative path',
  )

const envSchema = z.object({
  VITE_API_BASE_URL: apiBaseUrlSchema,
  VITE_APP_NAME: z.string().min(1).default('Al-Daqqa'),
  VITE_APP_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  VITE_DEFAULT_LOCALE: z.enum(['ar', 'en']).default('ar'),
})

const parsedEnv = envSchema.safeParse(import.meta.env)

if (!parsedEnv.success) {
  const issues = parsedEnv.error.issues
    .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
    .join('\n')

  throw new Error(`Invalid environment variables:\n${issues}`)
}

export const env = parsedEnv.data

export type Env = z.infer<typeof envSchema>
