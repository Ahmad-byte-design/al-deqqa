import type { AuthStatus, AuthUser } from '../types'

export interface UseAuthResult {
  status: AuthStatus
  user: AuthUser | null
  hasRole: (role: AuthUser['roles'][number]) => boolean
}

/**
 * Authentication integration point.
 * Replace this with the real session/token/user query once the backend strategy
 * is known. Until then guests are represented honestly as anonymous.
 */
function getCurrentUser(): AuthUser | null {
  return null
}

export function useAuth(): UseAuthResult {
  const status: AuthStatus = 'anonymous'
  const user = getCurrentUser()

  return {
    status,
    user,
    hasRole: (role) => (user ? user.roles.includes(role) : false),
  }
}
