import { useAuthStore } from '../store/auth-store'
import type { AuthStatus, AuthUser, UserRole } from '../types'

export interface UseAuthResult {
  status: AuthStatus
  user: AuthUser | null
  isAuthenticated: boolean
  hasRole: (role: UserRole) => boolean
}

/**
 * Reads the authenticated session from the auth store. The session is
 * restored on startup by `AuthBootstrap` (see use-auth-bootstrap.ts).
 */
export function useAuth(): UseAuthResult {
  const status = useAuthStore((state) => state.status)
  const user = useAuthStore((state) => state.user)

  return {
    status,
    user,
    isAuthenticated: status === 'authenticated' && user !== null,
    hasRole: (role) => user?.role === role,
  }
}
