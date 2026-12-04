import { create } from 'zustand'
import type { AuthSession, AuthStatus, AuthUser } from '../types'

const STORAGE_KEY = 'aldeqqa.auth.session'

interface StoredSession {
  accessToken: string
  refreshToken: string
  user: AuthUser
}

interface AuthState {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  status: AuthStatus
  /** Whether the current session is written to localStorage. */
  persisted: boolean
  setSession: (session: AuthSession, persist?: boolean) => void
  setUser: (user: AuthUser) => void
  reset: () => void
}

function readStoredSession(): StoredSession | null {
  if (typeof window === 'undefined') return null

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as Partial<StoredSession> | null
    if (!parsed?.accessToken || !parsed.refreshToken || !parsed.user) return null

    return {
      accessToken: parsed.accessToken,
      refreshToken: parsed.refreshToken,
      user: parsed.user,
    }
  } catch {
    return null
  }
}

function writeStoredSession(session: StoredSession) {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    // Storage can fail in private mode; the in-memory session still works.
  }
}

function clearStoredSession() {
  if (typeof window === 'undefined') return

  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage failures.
  }
}

const storedSession = readStoredSession()

const initialState = {
  user: storedSession?.user ?? null,
  accessToken: storedSession?.accessToken ?? null,
  refreshToken: storedSession?.refreshToken ?? null,
  status: (storedSession ? 'authenticated' : 'anonymous') as AuthStatus,
  persisted: Boolean(storedSession),
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  ...initialState,

  setSession: (session, persist = true) => {
    if (persist) {
      writeStoredSession({
        accessToken: session.accessToken,
        refreshToken: session.refreshToken,
        user: session.user,
      })
    } else {
      clearStoredSession()
    }

    set({
      user: session.user,
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      status: 'authenticated',
      persisted: persist,
    })
  },

  setUser: (user) => {
    set({ user })

    const { accessToken, refreshToken, persisted } = get()
    if (persisted && accessToken && refreshToken) {
      writeStoredSession({ accessToken, refreshToken, user })
    }
  },

  reset: () => {
    clearStoredSession()
    set({
      user: null,
      accessToken: null,
      refreshToken: null,
      status: 'anonymous',
      persisted: false,
    })
  },
}))

