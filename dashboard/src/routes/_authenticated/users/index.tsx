import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { VERIFIED_USER_ROLES } from '@/features/users/types'
import { UsersListPage } from '@/features/users/users-list-page'

const usersSearchSchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  limit: z.coerce.number().int().positive().catch(20),
  search: z.string().optional().catch(undefined),
  role: z.enum(VERIFIED_USER_ROLES).optional().catch(undefined),
  isActive: z.boolean().optional().catch(undefined),
})

export const Route = createFileRoute('/_authenticated/users/')({
  validateSearch: usersSearchSchema,
  component: UsersListPage,
})
