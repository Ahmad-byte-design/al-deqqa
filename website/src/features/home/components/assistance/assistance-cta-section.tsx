import { Link } from 'react-router'
import { Headset } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { buttonPrimary } from '@/shared/styles/classes'

export function AssistanceCTASection() {
  const { t } = useTranslation('common')

  return (
    <section className="border-y border-border bg-surface" aria-labelledby="home-assistance-title">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-5 py-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="flex flex-col items-start gap-3">
          <Headset className="h-7 w-7 text-text-muted" aria-hidden="true" />
          <h2 id="home-assistance-title" className="text-2xl">
            {t('home.assistance.title')}
          </h2>
          <p className="max-w-[48ch] text-text-muted">{t('home.assistance.subtitle')}</p>
          <Link className={buttonPrimary} to={PUBLIC_ROUTES.contact}>
            {t('home.assistance.cta')}
          </Link>
        </div>
        <img
          className="aspect-[3/2] w-full rounded-[0.25rem] bg-bg object-cover"
          src="/images/home/assistance/damascus-courtyard.webp"
          alt=""
          width={1024}
          height={656}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  )
}
