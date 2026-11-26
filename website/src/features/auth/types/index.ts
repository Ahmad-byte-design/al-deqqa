export type UserRole = 'customer' | 'band_owner' | 'band_member' | 'admin'

export interface AuthUser {
  id: string
  name: string
  roles: UserRole[]
}

export type AuthStatus = 'anonymous' | 'authenticated' | 'loading'
