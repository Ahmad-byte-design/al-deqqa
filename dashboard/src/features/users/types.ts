import type { AdminUser, Paginated, Role } from '@/types'

export const VERIFIED_USER_ROLES = ['admin', 'user'] as const satisfies readonly Role[]

export type UserRole = (typeof VERIFIED_USER_ROLES)[number]

export type ManagedUser = AdminUser

export type PaginatedUsers = Paginated<ManagedUser>

export interface UserListParams {
  page?: number
  limit?: number
  search?: string
  role?: UserRole
  isActive?: boolean
}
