import { useEffect, useRef, type RefObject } from 'react'
import { NavLink, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_NAV_ITEMS } from '@/app/router/routes'
import {
  activeNavLinkClass,
  navLinkClass,
  publicMobileNavActionsClass,
  publicMobileNavClass,
} from '@/shared/styles/classes'
import { AccountAction } from './account-action'
import { DesignEventAction } from './design-event-action'
import { ReservationsAction } from './reservations-action'

interface MobileNavigationProps {
  id: string
  open: boolean
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
}

export function MobileNavigation({ id, open, onClose, triggerRef }: MobileNavigationProps) {
  const { t } = useTranslation('common')
  const location = useLocation()
  const panelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    onClose()
  }, [location.pathname, onClose])

  useEffect(() => {
    if (!open) return

    panelRef.current?.querySelector<HTMLElement>('a[href]')?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open, onClose, triggerRef])

  if (!open) return null

  return (
    <nav id={id} ref={panelRef} className={publicMobileNavClass} aria-label={t('navigation.primary')}>
      {PUBLIC_NAV_ITEMS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          className={({ isActive }) =>
            `${navLinkClass}${isActive ? ` ${activeNavLinkClass}` : ''}`
          }
        >
          {t(item.labelKey)}
        </NavLink>
      ))}
      <div className={publicMobileNavActionsClass}>
        <DesignEventAction />
        <ReservationsAction />
        <AccountAction />
      </div>
    </nav>
  )
}
