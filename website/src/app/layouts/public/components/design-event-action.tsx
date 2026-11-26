import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { buttonPrimary } from '@/shared/styles/classes'

export function DesignEventAction() {
  const { t } = useTranslation('common')

  return (
    <Link className={buttonPrimary} to={PUBLIC_ROUTES.design}>
      {t('navigation.designEvent')}
    </Link>
  )
}
