import { NavLink, Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  activeNavLinkClass,
  appMainClass,
  brandClass,
  dashboardContentClass,
  dashboardHeaderClass,
  dashboardNavClass,
  dashboardShellClass,
  dashboardSidebarClass,
  navLinkClass,
} from '@/shared/styles/classes'

export function DashboardLayout() {
  const { t } = useTranslation('common')

  return (
    <div className={dashboardShellClass}>
      <aside className={dashboardSidebarClass} aria-label="Dashboard sidebar">
        <NavLink to="/dashboard" className={brandClass}>
          {t('app.name')}
        </NavLink>
        <nav className={dashboardNavClass}>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `${navLinkClass}${isActive ? ` ${activeNavLinkClass}` : ''}`
            }
          >
            {t('navigation.dashboard')}
          </NavLink>
        </nav>
      </aside>
      <div className={dashboardContentClass}>
        <header className={dashboardHeaderClass}>
          <span>{t('navigation.dashboard')}</span>
        </header>
        <main className={appMainClass}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
