/** Mirrors the roles returned by the backend (`role` field). */
export type UserRole = 'user' | 'admin'

export interface AuthUser {
  id: string
  fullName: string
  phone: string
  role: UserRole
}

/** Response shape for login, register, and refresh. */
export interface AuthSession {
  user: AuthUser
  accessToken: string
  refreshToken: string
  tokenType?: string
  expiresIn?: number
}

export interface LoginCredentials {
  phone: string
  password: string
}

export interface RegisterPayload {
  fullName: string
  phone: string
  password: string
}

export type AuthStatus = 'anonymous' | 'authenticated' | 'loading'
