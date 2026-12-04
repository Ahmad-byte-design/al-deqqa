import { useEffect, useRef } from 'react'
import { isApiError } from '@/shared/api'
import { getMe, refresh } from '../api/auth.api'
import { useAuthStore } from '../store/auth-store'

/**
 * Restores the session on startup:
 * - with an access token, revalidate it via `/auth/me`;
 * - with only a refresh token, mint a new pair via `/auth/refresh`.
 *
 * A 401 from `/auth/me` is handled by the axios interceptor, which refreshes
 * and retries. Any definitive auth failure clears the local session.
 */
export function useAuthBootstrap() {
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true

    const { accessToken, refreshToken, setUser, setSession, reset } =
      useAuthStore.getState()

    if (accessToken) {
      getMe()
        .then(setUser)
        .catch((error: unknown) => {
          if (isApiError(error) && (error.status === 401 || error.status === 403)) {
            reset()
            return
          }
          // Network failure: keep a persisted user, otherwise stop loading.
          if (useAuthStore.getState().status === 'loading') reset()
        })
      return
    }

    if (refreshToken) {
      refresh(refreshToken)
        .then((session) => setSession(session, useAuthStore.getState().persisted))
        .catch(() => reset())
    }
  }, [])
}

/** Invisible component that runs the session bootstrap once on mount. */
export function AuthBootstrap() {
  useAuthBootstrap()
  return null
}
