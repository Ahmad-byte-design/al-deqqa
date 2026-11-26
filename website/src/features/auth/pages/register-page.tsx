import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AUTH_ROUTES, PUBLIC_ROUTES } from '@/app/router/routes'
import { buttonSecondary, buttonText, pageNote, pageSection } from '@/shared/styles/classes'

export function RegisterPage() {
  const { t } = useTranslation('auth')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('register.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('register.subtitle')}</p>
      <p className={pageNote}>{t('register.integrationNotice')}</p>
      <Link className={buttonSecondary} to={PUBLIC_ROUTES.home}>
        {t('register.backHome')}
      </Link>
      <Link className={buttonText} to={AUTH_ROUTES.login}>
        {t('login.title')}
      </Link>
    </section>
  )
}
