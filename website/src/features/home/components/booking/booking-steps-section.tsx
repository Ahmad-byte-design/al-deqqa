import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { bookingSteps } from '../../data/home-content'
import { SectionHeading } from '../shared/section-heading'

export function BookingStepsSection() {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="home-booking-title"
      className="relative mx-auto w-full max-w-[1220px] px-4 py-16 sm:px-6 sm:py-20"
    >
      <SectionHeading id="home-booking-title">
        {t('home.booking.title')}
      </SectionHeading>

      <ol className="mx-auto mt-8 grid w-full max-w-[760px] grid-cols-1 justify-items-center gap-y-14 md:grid-cols-3 md:gap-x-30 md:gap-y-0">
        {bookingSteps.map((step, index) => (
          <li
            className="relative flex min-h-[205px] w-full max-w-[190px] flex-col items-center rounded-t-full border  border-[#94a9af] bg-card-cream pt-1"
            key={step.id}
          >
            {/* Circular image */}
            <div className="relative z-10 aspect-square w-[calc(100%-10px)] overflow-visible rounded-full border p-[5px]">
              <div className="relative size-full overflow-hidden  ">
                <AppImage
                  alt={t(step.altKey)}
                  className="size-full rounded-t-full  object-cover"
                  height={step.height}
                  src={step.src}
                  width={step.width}
                />

                {/* Image wave */}
                <AppImage
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-6 start-0 w-full"
                  src={step.wave}
                />
              </div>

              {/* Number badge */}
              <span className="absolute -bottom-3 left-1/2 inset-s-1/2 z-20 flex size-7  items-center justify-center rounded-full bg-brand font-latin text-sm text-white">
                {step.number}
              </span>
            </div>

            {/* Step content */}
            <div className="flex w-full flex-1 flex-col items-center gap-1 bg-card-cream px-3 pb-3 pt-4 text-center">
              <h3 className="text-sm font-medium text-brand sm:text-base">
                {t(step.titleKey)}
              </h3>

              <p className="text-xs leading-relaxed text-[#7f9aa2] sm:text-sm">
                {t(step.descriptionKey)}
              </p>
            </div>

            {/* Connecting arrow */}
            {index < bookingSteps.length - 1 && (
              <AppImage
                alt=""
                aria-hidden="true"
                className=" pointer-events-none absolute top-[30%] -left-[50%]  -inset-e-14 z-30 -rotate-120 hidden h-30 w-14 object-contain md:block "
                src="/images/home/decorations/booking-swoosh.svg"
           
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}