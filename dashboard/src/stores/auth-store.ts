import { create } from 'zustand'
import type { User, AuthResponse, TokenPair } from '@/types'

const REFRESH_TOKEN_KEY = 'aldeqqa_refresh_token'

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  status: AuthStatus
  setSession: (data: AuthResponse | TokenPair) => void
  setUser: (user: User | null) => void
  setStatus: (status: AuthStatus) => void
  reset: () => void
}

function getRefreshTokenFromStorage(): string | null {
  if (typeof window === 'undefined') return null
  try {
    return localStorage.getItem(REFRESH_TOKEN_KEY)
  } catch {
    return null
  }
}

function saveRefreshToken(token: string) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(REFRESH_TOKEN_KEY, token)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to save refresh token:', error)
  }
}

function removeRefreshToken() {
  if (typeof window === 'undefined') return
  try {
    localStorage.removeItem(REFRESH_TOKEN_KEY)
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to remove refresh token:', error)
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  accessToken: null,
  refreshToken: getRefreshTokenFromStorage(),
  status: 'idle',

  setSession: (data) => {
    const user = 'user' in data ? data.user : null
    const accessToken = data.accessToken
    const refreshToken = data.refreshToken

    saveRefreshToken(refreshToken)

    set({
      user,
      accessToken,
      refreshToken,
      status: user ? 'authenticated' : 'unauthenticated',
    })
  },

  setUser: (user) => set({ user }),

  setStatus: (status) => set({ status }),

  reset: () => {
    removeRefreshToken()
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      status: 'unauthenticated',
    })
  },
}))

// Expose store globally for the API client
if (typeof window !== 'undefined') {
  ;(window as unknown as { __authStore: typeof useAuthStore }).__authStore =
    useAuthStore
}
