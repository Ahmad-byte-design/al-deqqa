import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { startPanels } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

export function StartHereSection() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="home-start-title"
      className="mx-auto w-full max-w-[1289px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-start-title">
        {t('home.start.title')}
      </SectionHeading>

      <div className="grid grid-cols-1 gap-[31px] lg:grid-cols-2">
        {startPanels.map((panel) => (
          <article
            className="group relative flex min-h-[300px] items-center overflow-hidden rounded-[15px] bg-brand sm:min-h-[319px]"
            key={panel.id}
          >
            <AppImage
              alt={t(panel.image.altKey)}
              className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              height={panel.image.height}
              src={panel.image.src}
              width={panel.image.width}
            />
            {/* <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-l from-[#032c34]/90 via-[#032c34]/45 to-[#032c34]/5"
            /> */}

            <div className="relative z-10 flex w-[276px] max-w-[calc(100%-3rem)] flex-col   gap-[30px] ps-6 text-end text-white  sm:ps-12">
              <div className="flex flex-col gap-3 justify-end text-right">
                <h3 className="text-[22px] leading-[30px] font-medium tracking-[0.03em] sm:text-[25px]">
                  {t(panel.titleKey)}
                </h3>
                <p className="text-[18px] leading-8 sm:text-[20px]">
                  {t(panel.descriptionKey)}
                </p>
              </div>

              <Button
                onClick={() => navigate(panel.to)}
                variant="panelOutline"
              >
                {t(panel.ctaKey)}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
