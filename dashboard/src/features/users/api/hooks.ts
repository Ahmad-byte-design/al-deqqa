import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  getUser,
  listUsers,
  updateUserRole,
  updateUserStatus,
} from './users.api'
import { usersKeys } from './keys'
import type { UserListParams, UserRole } from '../types'

export function useUsersQuery(params: UserListParams) {
  return useQuery({
    queryKey: usersKeys.list(params),
    queryFn: () => listUsers(params),
  })
}

export function useUserQuery(userId: string, enabled = true) {
  return useQuery({
    queryKey: usersKeys.detail(userId),
    queryFn: () => getUser(userId),
    enabled,
  })
}

function useInvalidateUserQueries() {
  const queryClient = useQueryClient()

  return async (userId: string) => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: usersKeys.lists() }),
      queryClient.invalidateQueries({ queryKey: usersKeys.detail(userId) }),
    ])
  }
}

export function useUpdateUserStatusMutation() {
  const invalidateUserQueries = useInvalidateUserQueries()

  return useMutation({
    mutationFn: ({
      userId,
      isActive,
    }: {
      userId: string
      isActive: boolean
    }) => updateUserStatus(userId, isActive),
    onSuccess: (_, { userId }) => invalidateUserQueries(userId),
  })
}

export function useUpdateUserRoleMutation() {
  const invalidateUserQueries = useInvalidateUserQueries()

  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: UserRole }) =>
      updateUserRole(userId, role),
    onSuccess: (_, { userId }) => invalidateUserQueries(userId),
  })
}
