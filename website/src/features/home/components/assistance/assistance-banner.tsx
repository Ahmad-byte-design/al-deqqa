import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { SectionTitle } from '@/shared/components/section-title'

export function AssistanceBanner() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="home-assistance-title"
      className="mx-auto mt-20 w-full max-w-307.5 px-3 sm:px-6"
    >
      <div className="relative isolate flex min-h-55 flex-col items-start justify-center gap-6 overflow-hidden rounded-[15px] px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-12">

        {/* Background image */}
        <AppImage
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src="/images/home/assistance/team-banner.png"
        />

        {/* Content */}
        <div className="flex flex-col gap-3 text-price">
          <SectionTitle
            className="text-xl font-medium sm:text-2xl"
            id="home-assistance-title"
          >
            {t('home.assistance.title')}
          </SectionTitle>

          <p className="text-base sm:text-lg">
            {t('home.assistance.subtitle')}
          </p>
        </div>

        {/* CTA */}
        <Button
          className="w-[184px] shrink-0"
          onClick={() => navigate(PUBLIC_ROUTES.contact)}
          variant="outline"
        >
          {t('home.assistance.cta')}
        </Button>

      </div>
    </section>
  )
}