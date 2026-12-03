import { motion } from 'motion/react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/button'
import { PUBLIC_ROUTES } from '@/app/router/routes'

const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Centred, full-bleed hero from the Figma home frame (node 3:3). */
export function HomeHero() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <section
      aria-labelledby="home-hero-title"
      className="relative isolate flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-[#032c34] px-4 pb-20 pt-28 sm:min-h-[640px] sm:px-6 lg:min-h-[720px] lg:pb-28 lg:pt-32"
    >
      <AppImage
        alt={t('home.hero.imageAlt')}
        className="absolute inset-0 -z-20 size-full object-cover"
        height={936}
        loading="eager"
        src="/images/home/hero/celebration-hero.png"
        width={1680}
      />

      {/* Even tint keeps the copy legible, then fades into the dark frame bottom. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#032c34]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#032c34]/10 via-[#032c34]/25 to-[#032c34]"
      />

      <motion.div
        className="flex w-full max-w-[433px] flex-col items-center gap-9 text-center"
        transition={{ duration: 0.7, ease: smoothEase }}
        viewport={{ amount: 0.3, once: false }}
        whileInView={{ opacity: [0, 1], y: [40, 0] }}
      >
        <div className="flex flex-col items-center gap-3">
          <h1
            className="text-[32px] leading-[1.2] font-bold tracking-[0.03em] text-[#f8fdff] sm:text-[40px] sm:leading-[1.2] lg:text-[45px] lg:leading-[54px]"
            id="home-hero-title"
          >
            {t('home.hero.title')}
          </h1>

          <p className="text-[18px] leading-7 tracking-[0.03em] text-[#f8fdff] sm:text-[20px] sm:leading-7">
            {t('home.hero.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            onClick={() => navigate(PUBLIC_ROUTES.contact)}
            variant="heroOutline"
          >
            {t('home.hero.contactCta')}
          </Button>
          <Button
            onClick={() => navigate(PUBLIC_ROUTES.eventDesign)}
            variant="heroPrimary"
          >
            {t('home.hero.cta')}
          </Button>
        </div>
      </motion.div>
    </section>
  )
}
