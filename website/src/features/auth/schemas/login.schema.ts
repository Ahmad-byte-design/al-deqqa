import { z } from 'zod'
import {
  LOGIN_PASSWORD_MIN_LENGTH,
  LOGIN_PHONE_PATTERN,
} from '../constants/login'
import type { Translate } from '../types/login.types'

/**
 * Login validation lives outside the presentation layer so the form components
 * stay declarative and the schema can be tested or replaced independently.
 */
export function createLoginSchema(t: Translate) {
  return z.object({
    phone: z
      .string()
      .trim()
      .regex(LOGIN_PHONE_PATTERN, t('login.errors.phoneInvalid')),
    password: z
      .string()
      .min(LOGIN_PASSWORD_MIN_LENGTH, t('login.errors.passwordShort')),
    remember: z.boolean(),
  })
}
