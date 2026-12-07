import { Bell, Heart, UserRound } from 'lucide-react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AUTH_ROUTES, PUBLIC_ROUTES, getProfileRoute } from '@/app/router/routes'
import { useAuth } from '@/features/auth/hooks/use-auth'

type HeaderUserActionsProps = {
  layout?: 'desktop' | 'mobile'
  onNavigate?: () => void
}

const iconButtonBase =
  'relative inline-flex size-11 items-center justify-center rounded-[13px] border border-[#D7E5E7] bg-white/70 text-[#123F49] transition-colors duration-150 hover:border-[#119B98] hover:bg-[#f3fbfa] hover:text-[#119B98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]'

const iconButtonActive = 'border-[#119B98] bg-[#eef9f8] text-[#119B98]'

function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function HeaderUserActions({
  layout = 'desktop',
  onNavigate,
}: HeaderUserActionsProps) {
  const { t } = useTranslation('common')
  const { status, user } = useAuth()
  const isMobile = layout === 'mobile'

  if (status === 'loading') {
    return (
      <span
        className={cx(
          'inline-flex min-h-11 items-center text-sm text-[#718B92]',
          isMobile ? 'px-1' : 'min-w-[8rem] justify-end',
        )}
        aria-busy="true"
      >
        {t('app.loading')}
      </span>
    )
  }

  if (!user) {
    return (
      <div
        className={cx(
          'flex items-center gap-3',
          isMobile && 'flex-col items-stretch gap-2',
        )}
      >
        <Link
          to={AUTH_ROUTES.login}
          onClick={onNavigate}
          className={cx(
            'inline-flex min-h-11 items-center justify-center rounded-[13px] px-4 text-sm font-medium text-[#123F49] transition-colors hover:bg-[#f3fbfa] hover:text-[#119B98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]',
            isMobile && 'border border-[#D7E5E7] bg-white/70',
          )}
        >
          {t('navigation.login')}
        </Link>
        <Link
          to={AUTH_ROUTES.register}
          onClick={onNavigate}
          className={cx(
            'inline-flex min-h-11 items-center justify-center rounded-[13px] bg-[#119B98] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0d7f7c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]',
            isMobile && 'w-full',
          )}
        >
          {t('navigation.register')}
        </Link>
      </div>
    )
  }

  const items: Array<{
    to: string
    label: string
    icon: typeof UserRound
    badge?: boolean
  }> = [
    {
      to: getProfileRoute(),
      label: t('navigation.profile'),
      icon: UserRound,
    },
    {
      to: PUBLIC_ROUTES.favorites,
      label: t('navigation.favorites'),
      icon: Heart,
    },
    {
      to: PUBLIC_ROUTES.notifications,
      label: t('navigation.notifications'),
      icon: Bell,
      badge: true,
    },
  ]

  return (
    <div
      className={cx(
        'flex items-center gap-3',
        isMobile ? 'flex-col items-stretch' : 'gap-[11px]',
      )}
    >
        <Link
        to={PUBLIC_ROUTES.reservations}
        onClick={onNavigate}
        className={cx(
          'inline-flex min-h-11 items-center justify-center rounded-[13px] border border-[#119B98] px-5 text-sm text-[#123F49] transition-colors hover:bg-[#f3fbfa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]',
          isMobile && 'w-full',
        )}
      >
        {t('navigation.myReservations')}
      </Link>
      
      <div className={cx('flex items-center gap-3', isMobile && 'justify-start')}>
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            aria-label={label}
            title={label}
            className={({ isActive }) =>
              cx(iconButtonBase, isActive && iconButtonActive)
            }
          >
            <Icon className="size-[20px]" strokeWidth={1.8} aria-hidden="true" />
            {badge ? (
              <span
                className="absolute end-[8px] top-[8px] size-[6px] rounded-full bg-[#A6304D] ring-2 ring-white"
                aria-hidden="true"
              />
            ) : null}
          </NavLink>
        ))}
      </div>

    
    </div>
  )
}
