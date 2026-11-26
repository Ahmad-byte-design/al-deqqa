import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { buttonText, pageSection } from '@/shared/styles/classes'

export function NotFoundPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('app.notFound')}</h1>
      <Link className={buttonText} to="/">
        {t('navigation.home')}
      </Link>
    </section>
  )
}
