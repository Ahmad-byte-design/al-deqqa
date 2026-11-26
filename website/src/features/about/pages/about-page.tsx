import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { buttonPrimary, pageSection } from '@/shared/styles/classes'

export function AboutPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('about.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('about.subtitle')}</p>
      <p className="max-w-[62ch]">{t('about.body')}</p>
      <Link className={buttonPrimary} to={PUBLIC_ROUTES.design}>
        {t('about.browse')}
      </Link>
    </section>
  )
}
