import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { getErrorMessage } from '@/lib/api'
import { refresh, getMe } from './api/auth.api'

// Single-flight promise to prevent multiple concurrent bootstraps
let bootstrapPromise: Promise<void> | null = null

/**
 * Bootstrap authentication state from stored refresh token.
 * Memoized to ensure only one bootstrap runs even if called multiple times.
 * 
 * Flow:
 * 1. If no refresh token → set status to unauthenticated
 * 2. If refresh token exists → try refresh + getMe
 * 3. Verify user.role === 'admin', otherwise reject session
 * 4. On any failure → clear session and set unauthenticated
 */
export async function bootstrapAuth(): Promise<void> {
  // Return existing promise if bootstrap is already running
  if (bootstrapPromise) {
    return bootstrapPromise
  }

  bootstrapPromise = (async () => {
    const store = useAuthStore.getState()
    const { refreshToken, setSession, setStatus, reset } = store

    // No refresh token → unauthenticated
    if (!refreshToken) {
      setStatus('unauthenticated')
      return
    }

    try {
      setStatus('loading')

      // Refresh tokens
      const tokens = await refresh(refreshToken)

      // Get user info
      const user = await getMe()

      // Admin-only enforcement
      if (user.role !== 'admin') {
        reset()
        toast.error('هذا الحساب لا يملك صلاحية الوصول إلى لوحة التحكم')
        return
      }

      // Success: set authenticated session
      setSession({ ...tokens, user })
    } catch (error) {
      // Any failure during bootstrap → clear session
      const message = getErrorMessage(error)
      // eslint-disable-next-line no-console
      console.warn('Bootstrap failed:', message)
      reset()
    }
  })()

  // Reset memoization after completion
  bootstrapPromise.finally(() => {
    bootstrapPromise = null
  })

  return bootstrapPromise
}
