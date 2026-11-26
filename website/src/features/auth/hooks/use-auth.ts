import type { AuthStatus, AuthUser } from '../types'

export interface UseAuthResult {
  status: AuthStatus
  user: AuthUser | null
  hasRole: (role: AuthUser['roles'][number]) => boolean
}

/**
 * Authentication integration point.
 * Replace this implementation with the real auth state source
 * (cookie/session check, token store, /me query, etc.) once the backend strategy is known.
 */
function getCurrentUser(): AuthUser | null {
  // Integration point: replace with real auth state (session/cookie/token/user query).
  return null
}

export function useAuth(): UseAuthResult {
  const status: AuthStatus = 'anonymous'
  const user = getCurrentUser()

  return {
    status,
    user,
    hasRole: (role) => {
      if (!user) return false
      return user.roles.includes(role)
    },
  }
}
