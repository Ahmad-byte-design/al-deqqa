import { apiClient, isApiError } from '@/shared/api'
import { useAuthStore } from '../store/auth-store'
import type {
  AuthSession,
  AuthUser,
  LoginCredentials,
  RegisterPayload,
} from '../types'

function isConnectionError(error: unknown): boolean {
  if (isApiError(error)) return error.status === undefined || error.status >= 500
  return true
}

function mockId(value: string): string {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0
  }
  return `mock-user-${Math.abs(hash)}`
}

function buildMockSession(user: AuthUser): AuthSession {
  const now = Date.now()
  return {
    user,
    accessToken: `mock-access-${user.id}-${now}`,
    refreshToken: `mock-refresh-${user.id}-${now}`,
    tokenType: 'Bearer',
    expiresIn: 60 * 60,
  }
}

function mockUserFromPhone(phone: string, fullName?: string): AuthUser {
  const normalizedPhone = phone.trim() || '0000000000'
  return {
    id: mockId(normalizedPhone),
    fullName: fullName?.trim() || 'Mock User',
    phone: normalizedPhone,
    role: 'user',
  }
}

function currentMockUser(fallbackPhone = '0000000000'): AuthUser {
  return useAuthStore.getState().user ?? mockUserFromPhone(fallbackPhone)
}

export async function login(credentials: LoginCredentials): Promise<AuthSession> {
  try {
    const { data } = await apiClient.post<AuthSession>('/auth/login', credentials)
    return data
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error
    return buildMockSession(mockUserFromPhone(credentials.phone))
  }
}

export async function register(payload: RegisterPayload): Promise<AuthSession> {
  try {
    const { data } = await apiClient.post<AuthSession>('/auth/register', payload)
    return data
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error
    return buildMockSession(mockUserFromPhone(payload.phone, payload.fullName))
  }
}

export async function refresh(refreshToken: string): Promise<AuthSession> {
  try {
    const { data } = await apiClient.post<AuthSession>('/auth/refresh', {
      refreshToken,
    })
    return data
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error
    return buildMockSession(currentMockUser())
  }
}

export async function logout(refreshToken: string): Promise<void> {
  try {
    await apiClient.post('/auth/logout', { refreshToken })
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error
    // Offline/mock fallback: local session is cleared by the caller.
  }
}

export async function getMe(): Promise<AuthUser> {
  try {
    const { data } = await apiClient.get<AuthUser>('/auth/me')
    return data
  } catch (error: unknown) {
    if (!isConnectionError(error)) throw error
    return currentMockUser()
  }
}
