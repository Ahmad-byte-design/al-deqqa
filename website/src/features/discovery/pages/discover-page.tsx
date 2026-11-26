import { useTranslation } from 'react-i18next'

export function DiscoverPage() {
  const { t } = useTranslation('common')

  return (
    <section className="page">
      <h1>{t('navigation.discover')}</h1>
      <p>Browse and filter bands for your event.</p>
    </section>
  )
}
