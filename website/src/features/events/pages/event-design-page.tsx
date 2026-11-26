import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import {
  buttonSecondary,
  buttonText,
  homeActionsClass,
  pageNote,
  pageSection,
} from '@/shared/styles/classes'

/** Explicit placeholder for the custom-event flow described in the wireframe. */
export function EventDesignPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <h1 className="text-2xl">{t('design.title')}</h1>
      <p className="max-w-[62ch] text-text-muted">{t('design.subtitle')}</p>
      <p className={pageNote}>{t('design.integrationNotice')}</p>
      <div className={homeActionsClass}>
        <Link className={buttonSecondary} to={PUBLIC_ROUTES.packages}>
          {t('design.packages')}
        </Link>
        <Link className={buttonText} to={PUBLIC_ROUTES.contact}>
          {t('design.help')}
        </Link>
      </div>
    </section>
  )
}
