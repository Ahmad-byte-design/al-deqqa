import { CalendarDays } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES, buildLoginUrl } from '@/app/router/routes'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { LinkButton } from '@/shared/components/link-button'
import { publicActionLoading } from '@/shared/styles/classes'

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
    <LinkButton className="w-[106px]" variant="secondaryCompact" to={destination}>
      <CalendarDays aria-hidden="true" />
      {t('navigation.myReservations')}
    </LinkButton>
  )
}
