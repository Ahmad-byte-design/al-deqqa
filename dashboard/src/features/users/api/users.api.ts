import { z } from 'zod'
import { apiClient } from '@/lib/api'
import type { AdminUser, Paginated } from '@/types'
import {
  VERIFIED_USER_ROLES,
  type UserListParams,
  type UserRole,
} from '../types'

export const usersListParamsSchema = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).default(20),
  search: z.string().trim().optional(),
  role: z.enum(VERIFIED_USER_ROLES).optional(),
  isActive: z.boolean().optional(),
})

export async function listUsers(
  params: UserListParams = {}
): Promise<Paginated<AdminUser>> {
  const filters = usersListParamsSchema.parse(params)
  const queryParams: {
    page: number
    limit: number
    search?: string
    role?: UserRole
    isActive?: boolean
  } = {
    page: filters.page,
    limit: filters.limit,
  }

  if (filters.search) queryParams.search = filters.search
  if (filters.role) queryParams.role = filters.role
  if (filters.isActive !== undefined) {
    queryParams.isActive = filters.isActive
  }

  const { data } = await apiClient.get<Paginated<AdminUser>>('/admin/users', {
    params: queryParams,
  })

  return data
}

export async function getUser(userId: string): Promise<AdminUser> {
  const { data } = await apiClient.get<AdminUser>(`/admin/users/${userId}`)
  return data
}

export async function updateUserStatus(
  userId: string,
  isActive: boolean
): Promise<void> {
  await apiClient.patch<void>(`/admin/users/${userId}/status`, { isActive })
}

export async function updateUserRole(
  userId: string,
  role: UserRole
): Promise<void> {
  await apiClient.patch<void>(`/admin/users/${userId}/role`, { role })
}
