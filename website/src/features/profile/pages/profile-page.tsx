import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { useAuth } from '@/features/auth/hooks/use-auth'
import { useLogoutMutation } from '@/features/auth/hooks/use-logout-mutation'
import { Reveal } from '@/shared/components/motion'
import { buttonSecondary, pageSection } from '@/shared/styles/classes'

export function ProfilePage() {
  const { t } = useTranslation('common')
  const { user } = useAuth()
  const logoutMutation = useLogoutMutation()
  const navigate = useNavigate()

  async function handleLogout() {
    await logoutMutation.mutateAsync().catch(() => undefined)
    navigate(PUBLIC_ROUTES.home, { replace: true })
  }

  return (
    <section className={pageSection}>
      <Reveal className="w-full" distance={20}>
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl">{t('profile.title')}</h1>
          <p className="max-w-[62ch] text-text-muted">{t('profile.subtitle')}</p>

          {user && (
            <dl className="grid gap-2 text-sm">
              <div className="flex flex-wrap gap-2">
                <dt className="font-semibold text-brand">
                  {t('profile.fullName')}:
                </dt>
                <dd className="text-text-muted">{user.fullName}</dd>
              </div>
              <div className="flex flex-wrap gap-2">
                <dt className="font-semibold text-brand">
                  {t('profile.phone')}:
                </dt>
                <dd className="text-text-muted" dir="ltr">
                  {user.phone}
                </dd>
              </div>
            </dl>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <Link className={buttonSecondary} to={PUBLIC_ROUTES.reservations}>
              {t('navigation.myReservations')}
            </Link>
            <button
              className={buttonSecondary}
              disabled={logoutMutation.isPending}
              onClick={() => void handleLogout()}
              type="button"
            >
              {logoutMutation.isPending
                ? t('profile.loggingOut')
                : t('profile.logout')}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
