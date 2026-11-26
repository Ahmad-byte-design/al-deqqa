import { useTranslation } from 'react-i18next'

export function RegisterPage() {
  const { t } = useTranslation('auth')

  return (
    <section className="page">
      <h1>{t('register.title')}</h1>
      <p>{t('register.subtitle')}</p>
    </section>
  )
}
