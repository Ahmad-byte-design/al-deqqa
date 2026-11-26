import type { PropsWithChildren } from 'react'
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/features/auth/hooks/use-auth'
import type { UserRole } from '@/features/auth/types'

interface RoleGuardProps extends PropsWithChildren {
  allowedRoles: UserRole[]
  redirectTo?: string
}

export function RoleGuard({ allowedRoles, redirectTo = '/dashboard' }: RoleGuardProps) {
  const { user, status } = useAuth()

  if (status === 'loading') {
    return <div role="status" aria-live="polite">Loading...</div>
  }

  const isAllowed = Boolean(user && allowedRoles.some((role) => user.roles.includes(role)))

  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />
  }

  return <Outlet />
}
