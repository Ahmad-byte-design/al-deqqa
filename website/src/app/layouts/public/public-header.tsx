import { useCallback, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import { PUBLIC_NAV_ITEMS, PUBLIC_ROUTES } from '@/app/router/routes'
import {
  activeNavLinkClass,
  brandClass,
  navLinkClass,
  publicHeaderActionsClass,
  publicHeaderClass,
  publicHeaderInnerClass,
  publicMenuButtonClass,
  publicNavClass,
} from '@/shared/styles/classes'
import { AccountAction } from './components/account-action'
import { DesignEventAction } from './components/design-event-action'
import { MobileNavigation } from './components/mobile-navigation'
import { ReservationsAction } from './components/reservations-action'

const MOBILE_NAV_ID = 'public-mobile-nav'

export function PublicHeader() {
  const { t } = useTranslation('common')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className={publicHeaderClass}>
      <div className={publicHeaderInnerClass}>
        <Link to={PUBLIC_ROUTES.home} className={brandClass}>
          {t('app.name')}
        </Link>

        <nav className={publicNavClass} aria-label={t('navigation.primary')}>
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
        </nav>

        <div className={publicHeaderActionsClass}>
          {/* <AccountAction /> */}
          <ReservationsAction />
          <DesignEventAction />
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className={publicMenuButtonClass}
          aria-expanded={menuOpen}
          aria-controls={MOBILE_NAV_ID}
          aria-label={t(menuOpen ? 'navigation.closeMenu' : 'navigation.openMenu')}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <MobileNavigation
        id={MOBILE_NAV_ID}
        open={menuOpen}
        onClose={closeMenu}
        triggerRef={menuButtonRef}
      />
    </header>
  )
}
