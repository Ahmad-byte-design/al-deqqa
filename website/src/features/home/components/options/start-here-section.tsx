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
      className="mx-auto w-full max-w-[1220px] px-4 pt-20 sm:px-6"
    >
      <SectionHeading id="home-start-title">{t('home.start.title')}</SectionHeading>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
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
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-l from-brand/85 via-brand/45 to-transparent"
            />
            <div className="relative z-10 flex max-w-[250px] flex-col gap-5 px-6 text-right text-white sm:px-8">
              <h3 className="text-xl font-medium tracking-wide sm:text-2xl">
                {t(panel.titleKey)}
              </h3>
              <p className="text-base leading-8">{t(panel.descriptionKey)}</p>
              <Button
                className="w-[184px]"
                onClick={() => navigate(panel.to)}
                variant={panel.variant === 'design' ? 'primary' : 'outline'}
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
