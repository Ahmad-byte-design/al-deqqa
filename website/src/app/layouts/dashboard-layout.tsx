import { NavLink, Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'

export function DashboardLayout() {
  const { t } = useTranslation('common')

  return (
    <div className="app-shell app-shell--dashboard">
      <aside className="dashboard-sidebar" aria-label="Dashboard sidebar">
        <NavLink to="/dashboard" className="app-brand">
          {t('app.name')}
        </NavLink>
        <nav className="dashboard-nav">
          <NavLink to="/dashboard">{t('navigation.dashboard')}</NavLink>
        </nav>
      </aside>
      <div className="dashboard-content">
        <header className="dashboard-header">
          <span>{t('navigation.dashboard')}</span>
        </header>
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
