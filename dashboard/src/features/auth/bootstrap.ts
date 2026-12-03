import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { getErrorMessage } from '@/lib/api'
import { refresh, getMe } from './api/auth.api'

// Single-flight promise to prevent multiple concurrent bootstraps
// Once completed, the promise is kept to prevent re-runs
let bootstrapPromise: Promise<void> | null = null

/**
 * Bootstrap authentication state from stored refresh token.
 * Memoized to ensure only one bootstrap runs per page load.
 * Once completed, it will not run again unless resetBootstrapForTests() is called.
 * 
 * Flow:
 * 1. If no refresh token → set status to unauthenticated
 * 2. If refresh token exists → try refresh + getMe
 * 3. Verify user.role === 'admin', otherwise reject session
 * 4. On 401/403 error → clear session and set unauthenticated
 * 5. On network/5xx error → keep refresh token, show toast, set unauthenticated
 */
export async function bootstrapAuth(): Promise<void> {
  // Return existing promise if bootstrap has already run or is running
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
      // Check if it's an authentication error (401/403)
      const isAuthError =
        error &&
        typeof error === 'object' &&
        'response' in error &&
        error.response &&
        typeof error.response === 'object' &&
        'status' in error.response &&
        (error.response.status === 401 || error.response.status === 403)

      if (isAuthError) {
        // Auth error: clear the session
        const message = getErrorMessage(error)
        // eslint-disable-next-line no-console
        console.warn('Bootstrap auth failed:', message)
        reset()
      } else {
        // Network/server error: keep refresh token but show error
        setStatus('unauthenticated')
        toast.error('تعذّر الاتصال بالخادم')
        // eslint-disable-next-line no-console
        console.warn('Bootstrap network error:', getErrorMessage(error))
      }
    }
  })()

  // Keep the promise to prevent re-runs in the same page load
  return bootstrapPromise
}

/**
 * Reset bootstrap memoization for testing purposes.
 * @internal Use only in tests.
 */
export function resetBootstrapForTests(): void {
  bootstrapPromise = null
}
