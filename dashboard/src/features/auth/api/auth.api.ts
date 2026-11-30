import { apiClient } from '@/lib/api'
import type {
  LoginRequest,
  AuthResponse,
  TokenPair,
  User,
  UpdateProfileRequest,
} from '@/types'

export async function login(credentials: LoginRequest): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>(
    '/auth/login',
    credentials
  )
  return data
}

export async function refresh(refreshToken: string): Promise<TokenPair> {
  const { data } = await apiClient.post<TokenPair>('/auth/refresh', {
    refreshToken,
  })
  return data
}

export async function logout(refreshToken: string): Promise<void> {
  try {
    await apiClient.post('/auth/logout', { refreshToken })
  } catch (error) {
    // Always clear local state even if the request fails
    // eslint-disable-next-line no-console
    console.warn('Logout request failed, but clearing local session:', error)
  }
}

export async function getMe(): Promise<User> {
  const { data } = await apiClient.get<User>('/auth/me')
  return data
}

export async function updateMe(
  updates: UpdateProfileRequest
): Promise<User> {
  const { data } = await apiClient.patch<User>('/users/me', updates)
  return data
}
