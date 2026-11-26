import { Link, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AUTH_ROUTES, PUBLIC_ROUTES, isSafeReturnTo } from '@/app/router/routes'
import { buttonSecondary, buttonText, pageNote, pageSection } from '@/shared/styles/classes'

export function LoginPage() {
  const { t } = useTranslation('auth')
  const [searchParams] = useSearchParams()
  const returnTo = searchParams.get('returnTo')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('login.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('login.subtitle')}</p>
      {isSafeReturnTo(returnTo) && <p>{t('login.returnNotice')}</p>}
      <p className={pageNote}>{t('login.integrationNotice')}</p>
      <Link className={buttonSecondary} to={PUBLIC_ROUTES.home}>
        {t('login.backHome')}
      </Link>
      <Link className={buttonText} to={AUTH_ROUTES.register}>
        {t('register.title')}
      </Link>
    </section>
  )
}
