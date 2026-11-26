import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/features/auth/hooks/use-auth'

export function ProtectedRoute() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return <div role="status" aria-live="polite">Loading...</div>
  }

  if (status === 'anonymous') {
    return <Navigate to="/auth/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
