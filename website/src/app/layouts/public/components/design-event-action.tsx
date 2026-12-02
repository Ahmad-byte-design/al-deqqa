import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { LinkButton } from '@/shared/components/link-button'

export function DesignEventAction() {
  const { t } = useTranslation('common')

  return (
    <LinkButton
      className="w-[167px]"
      variant="primaryCompact"
      to={PUBLIC_ROUTES.eventDesign}
    >
      {t('navigation.designEvent')}
    </LinkButton>
  )
}
