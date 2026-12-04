import type { LoginFormValues } from '../types/login.types'

/** Local phone format accepted by the login form. */
export const LOGIN_PHONE_PATTERN = /^[\d+\-()\s]{7,20}$/

export const LOGIN_PASSWORD_MIN_LENGTH = 8

export const LOGIN_PHONE_INPUT_ID = 'login-phone'
export const LOGIN_PASSWORD_INPUT_ID = 'login-password'
export const LOGIN_REMEMBER_INPUT_ID = 'login-remember'

export const DEFAULT_LOGIN_VALUES: LoginFormValues = {
  phone: '',
  password: '',
  remember: true,
}
