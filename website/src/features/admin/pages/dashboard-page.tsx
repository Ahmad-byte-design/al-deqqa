import { useTranslation } from 'react-i18next'

export function DashboardPage() {
  const { t } = useTranslation('common')

  return (
    <section className="page">
      <h1>{t('navigation.dashboard')}</h1>
      <p>Role-aware dashboard entry point. Feature modules will plug in here.</p>
    </section>
  )
}
