import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { AUTH_ROUTES, getProfileRoute } from '@/app/router/routes'
import { publicActionAccount, publicActionLoading } from '@/shared/styles/classes'

export function AccountAction() {
  const { t } = useTranslation('common')
  const { status, user } = useAuth()

  if (status === 'loading') {
    return (
      <span className={publicActionLoading} aria-busy="true">
        {t('app.loading')}
      </span>
    )
  }

  return (
    <Link
      className={publicActionAccount}
      to={user ? getProfileRoute() : AUTH_ROUTES.login}
    >
      {user ? t('navigation.profile') : t('navigation.login')}
    </Link>
  )
}
