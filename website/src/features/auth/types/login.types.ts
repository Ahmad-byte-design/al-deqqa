/** Values handled by the login form before the request is sent. */
export interface LoginFormValues {
  phone: string
  password: string
  remember: boolean
}

export interface LoginFormProps {
  /** Safe internal destination to reach after a successful login. */
  returnTo?: string | null
}

/** Minimal translation signature used by the feature schema. */
export type Translate = (key: string) => string
