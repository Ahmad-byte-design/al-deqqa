import { NavLink, Outlet } from 'react-router'
import { useTranslation } from 'react-i18next'

export function PublicLayout() {
  const { t } = useTranslation('common')

  return (
    <div className="app-shell">
      <header className="app-header">
        <NavLink to="/" className="app-brand">
          {t('app.name')}
        </NavLink>
        <nav aria-label="Main navigation" className="app-nav">
          <NavLink to="/">{t('navigation.home')}</NavLink>
          <NavLink to="/discover">{t('navigation.discover')}</NavLink>
          <NavLink to="/auth/login">{t('navigation.login')}</NavLink>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
