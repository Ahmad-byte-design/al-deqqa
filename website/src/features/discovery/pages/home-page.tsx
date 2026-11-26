import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export function HomePage() {
  const { t } = useTranslation('common')

  return (
    <section className="page">
      <h1>{t('app.name')}</h1>
      <p>Discover bands, compare packages, and book live music for your event.</p>
      <Link to="/discover">{t('navigation.discover')}</Link>
    </section>
  )
}
