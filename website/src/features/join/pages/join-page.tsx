import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { Reveal } from '@/shared/components/motion'
import { buttonSecondary, pageNote, pageSection } from '@/shared/styles/classes'

/** Honest destination for «انضم إلينا» until band registration is available. */
export function JoinPage() {
  const { t } = useTranslation('common')

  return (
    <section className={pageSection}>
      <Reveal className="w-full" distance={20}>
        <div className="flex flex-col items-start gap-4">
          <h1 className="text-2xl">{t('join.title')}</h1>
          <p className="max-w-[62ch] text-text-muted">{t('join.subtitle')}</p>
          <p className={pageNote}>{t('join.integrationNotice')}</p>
          <Link className={buttonSecondary} to={PUBLIC_ROUTES.contact}>
            {t('join.contact')}
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
