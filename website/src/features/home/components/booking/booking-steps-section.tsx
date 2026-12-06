import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { useStaggerReveal } from '@/shared/components/motion'
import { bookingSteps } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

export function BookingStepsSection() {
  const { t } = useTranslation('common')
  const { ref, state, containerVariants, itemVariants } =
    useStaggerReveal<HTMLOListElement>({ stagger: 0.18 })

  return (
    <section
      aria-labelledby="home-booking-title"
      className="relative mx-auto w-full max-w-[1200px] px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeading id="home-booking-title">
        {t('home.booking.title')}
      </SectionHeading>

      <motion.ol
        animate={state}
        className="mx-auto grid w-full max-w-[1200px] grid-cols-1 justify-items-center gap-y-14 md:grid-cols-3 md:gap-x-10 md:gap-y-0 lg:gap-x-[100px] xl:gap-x-[142px]"
        initial={false}
        ref={ref}
        variants={containerVariants}
      >
        {bookingSteps.map((step, index) => (
          <motion.li
            className="relative flex min-h-[388px] w-full max-w-[305px] flex-col items-center rounded-t-[200px] border border-[#94a9af] bg-card-cream pt-[13px]"
            key={step.id}
            variants={itemVariants}
          >
            <div className="relative w-[282px] max-w-[calc(100%-16px)]">
              <div className="relative h-[236px] overflow-hidden rounded-t-[140px] sm:h-[279px]">
                <AppImage
                  alt={t(step.altKey)}
                  className="size-full object-cover"
                  height={step.height}
                  src={step.src}
                  width={step.width}
                />

                {/* White ellipse that blends the photo into the card. */}
                <AppImage
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-[42px] w-full"
                  src={step.wave}
                />
              </div>

              {/* Number badge */}
              <span className="absolute bottom-1 left-1/2 z-20 flex size-9 -translate-x-1/2 items-center justify-center rounded-full bg-brand font-latin text-xl leading-6 text-white">
                {step.number}
              </span>
            </div>

            {/* Step content */}
            <div className="relative z-10 flex w-[245px] max-w-[calc(100%-32px)] flex-col items-center gap-3 bg-card-cream text-center">
              <h3 className="text-[22px] leading-[29px] font-medium text-brand sm:text-[24px]">
                {t(step.titleKey)}
              </h3>

              <p className="text-[16px] leading-7 text-[#7f9aa2] sm:text-[18px]">
                {t(step.descriptionKey)}
              </p>
            </div>

            {/* Connecting arrow */}
            {index < bookingSteps.length - 1 && (
              <AppImage
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute top-[35%] -left-[96px] z-30 hidden h-[120px] w-[51px] -rotate-[120deg] object-contain xl:block"
                src="/images/home/decorations/booking-swoosh.svg"
              />
            )}
          </motion.li>
        ))}
      </motion.ol>
    </section>
  )
}
