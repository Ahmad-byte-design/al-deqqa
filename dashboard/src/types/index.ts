// Shared API types from the contract (docs/openapi/band-booking-api-bands-updated.yaml)

export type Role = 'user' | 'admin'

export interface User {
  id: string
  fullName: string
  phone: string
  role: Role
}

export interface AdminUser extends User {
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
  tokenType?: string
  expiresIn?: number
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  tokenType?: string
  expiresIn?: number
}

export interface LoginRequest {
  phone: string
  password: string
}

export interface UpdateProfileRequest {
  fullName?: string
  phone?: string
}

export interface ApiErrorBody {
  statusCode: number
  message: string | string[]
  error?: string
}

export interface Paginated<T> {
  items: T[]
  page: number
  limit: number
  total: number
}
