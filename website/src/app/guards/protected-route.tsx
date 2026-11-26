import { Navigate, Outlet, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { buildLoginUrl } from '@/app/router/routes'
import { useAuth } from '@/features/auth/hooks/use-auth'

export function ProtectedRoute() {
  const { t } = useTranslation('common')
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <div role="status" aria-live="polite">
        {t('app.loading')}
      </div>
    )
  }

  if (status === 'anonymous') {
    return <Navigate to={buildLoginUrl(`${location.pathname}${location.search}`)} replace />
  }

  return <Outlet />
}
