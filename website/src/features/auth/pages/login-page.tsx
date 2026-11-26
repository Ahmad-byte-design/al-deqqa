import { useTranslation } from 'react-i18next'

export function LoginPage() {
  const { t } = useTranslation('auth')

  return (
    <section className="page">
      <h1>{t('login.title')}</h1>
      <p>{t('login.subtitle')}</p>
    </section>
  )
}
