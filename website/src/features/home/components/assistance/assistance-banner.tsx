import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { Button } from '@/shared/components/button'
import { SectionTitle } from '@/shared/components/section-title'

export function AssistanceBanner() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="home-assistance-title"
      className="mx-auto mt-10 w-full max-w-[1200px] px-4 sm:px-6"
    >
      <div
        className="relative isolate flex min-h-[220px] w-full flex-col items-start justify-center gap-5 overflow-hidden rounded-[15px] bg-cover bg-center bg-no-repeat px-6 py-8 sm:min-h-[280px] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-20 lg:min-h-[340px]"
        style={{ backgroundImage: "url('/images/home/assistance/team-banner.png')" }}
      >
        {/* Content */}
        <div className="flex flex-col gap-3 text-price">
          <SectionTitle
            className="text-[22px] leading-[29px] font-medium sm:text-[24px]"
            id="home-assistance-title"
          >
            {t('home.assistance.title')}
          </SectionTitle>

          <p className="text-[18px] leading-6 sm:text-[20px] px-10">
            {t('home.assistance.subtitle')}
          </p>
        </div>

        {/* CTA */}
        <Button
          className="shrink-0"
          onClick={() => navigate(PUBLIC_ROUTES.contact)}
          variant="bannerOutline"
        >
          {t('home.assistance.cta')}
        </Button>
      </div>
    </section>
  )
}
