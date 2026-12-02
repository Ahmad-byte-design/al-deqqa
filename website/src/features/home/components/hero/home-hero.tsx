import { motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { PUBLIC_ROUTES } from '@/app/router/routes'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function HomeHero() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="home-hero-title"
      className="mx-auto grid h-[80vh] w-full max-w-[1200px] grid-cols-1 items-center gap-10 overflow-x-clip px-4 sm:px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
    >
      <motion.div
        className="flex flex-col items-start gap-8 text-right"
        transition={{ duration: 0.7, ease: smoothEase }}
        viewport={{ amount: 0.3, once: false }}
        whileInView={{ opacity: [0, 1], y: [64, 0] }}
      >
        <h1
          className="text-[32px] leading-[1.15] font-medium text-brand sm:text-[38px] lg:text-[45px]"
          id="home-hero-title"
        >
          <span className="block">{t('home.hero.titleFirst')}</span>
          <span className="block">
            {t('home.hero.titleSecondLead')}
            <span className="text-teal">{t('home.hero.titleSecondAccent')}</span>
          </span>
        </h1>

        <p className="max-w-[46ch] text-lg leading-7 text-brand sm:text-xl sm:leading-8">
          {t('home.hero.subtitleLead')}
          <span className="font-medium text-teal">{t('home.hero.brand')}</span>
          {t('home.hero.subtitleTail')}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            className="w-[172px]"
            onClick={() => navigate(PUBLIC_ROUTES.contact)}
            variant="outline"
          >
            {t('home.hero.contactCta')}
          </Button>
          <Button
            className="w-[218px]"
            onClick={() => navigate(PUBLIC_ROUTES.eventDesign)}
            variant="primary"
          >
            {t('home.hero.cta')}
          </Button>
        </div>
      </motion.div>

      <motion.div
        className="relative w-full"
        transition={{ duration: 0.8, ease: smoothEase }}
        viewport={{ amount: 0.3, once: false }}
        whileInView={{ opacity: [0, 1], x: [-90, 0] }}
      >
        <AppImage
          alt={t('home.hero.imageAlt')}
          className="aspect-766/463 h-auto w-full object-cover"
          height={463}
          src="/images/home/hero/celebration-hero.png"
          width={766}
        />
      </motion.div>
    </section>
  )
}
