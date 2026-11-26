import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export function NotFoundPage() {
  const { t } = useTranslation('common')

  return (
    <section className="page">
      <h1>{t('app.notFound')}</h1>
      <Link to="/">{t('navigation.home')}</Link>
    </section>
  )
}
