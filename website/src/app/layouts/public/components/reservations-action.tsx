import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CalendarDays } from 'lucide-react'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { PUBLIC_ROUTES, buildLoginUrl } from '@/app/router/routes'
import { publicAction, publicActionLoading } from '@/shared/styles/classes'

export function ReservationsAction() {
  const { t } = useTranslation('common')
  const { status } = useAuth()

  if (status === 'loading') {
    return (
      <span className={publicActionLoading} aria-busy="true">
        {t('app.loading')}
      </span>
    )
  }

  const destination =
    status === 'authenticated'
      ? PUBLIC_ROUTES.reservations
      : buildLoginUrl(PUBLIC_ROUTES.reservations)

  return (
    <Link className={publicAction} to={destination}>
      <CalendarDays aria-hidden="true" />
      {t('navigation.myReservations')}
    </Link>
  )
}
