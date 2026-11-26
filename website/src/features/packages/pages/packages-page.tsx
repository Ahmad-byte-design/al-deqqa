import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { buttonSecondary, pageNote, pageSection } from '@/shared/styles/classes'

export function PackagesPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('packages.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('packages.subtitle')}</p>
      <p className={pageNote}>{t('packages.empty')}</p>
      <Link className={buttonSecondary} to={PUBLIC_ROUTES.contact}>
        {t('packages.help')}
      </Link>
    </section>
  )
}
