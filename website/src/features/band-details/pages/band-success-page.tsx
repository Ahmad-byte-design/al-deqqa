import { Link, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Check, FileSearch } from 'lucide-react'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { apiNumber } from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { useBookingDetail } from '@/shared/hooks/use-booking-detail'
import { formatBookingReference } from '@/shared/lib/booking'
import { BandDetailError, BandDetailLoading } from '../components/band-detail-status'
import { useBandDetailResult } from '../hooks/use-band-detail'

interface SuccessLocationState {
  bookingId?: string
}

const nextSteps = [
  { id: 'submit', icon: Check, tone: 'complete' },
  { id: 'review', icon: FileSearch, tone: 'current' },
  { id: 'confirm', icon: Check, tone: 'upcoming' },
] as const

type StepTone = (typeof nextSteps)[number]['tone']

const circleToneClasses: Record<StepTone, string> = {
  complete: 'border-[#19AAA5] bg-[#19AAA5] text-white',
  current:
    'border-[#E9CC8A] bg-[#FAEDCC] text-[#997536] shadow-[0_0_0_4px_#F9F2E4]',
  upcoming: 'border-[#D7E1E3] bg-[#EDF1F1] text-[#849CA5]',
}

/** Post-submit confirmation for the band booking wizard. */
export function BandSuccessPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const location = useLocation()
  const { i18n, t } = useTranslation('common')
  const { detail, isError, isLoading, refetch } = useBandDetailResult(bandId)
  const bookingId = (location.state as SuccessLocationState | null)?.bookingId
  const { data: booking } = useBookingDetail(bookingId)
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const totalPrice = apiNumber(booking?.totalPrice)

  if (isLoading) {
    return <BandDetailLoading />
  }

  if (isError) {
    return <BandDetailError onRetry={refetch} />
  }

  if (!detail) {
    return <NotFoundPage />
  }

  return (
    <div className="min-h-full bg-[#F4F6F6]" dir="rtl">
      <div className="mx-auto flex w-full max-w-[852px] flex-col items-center px-4 pb-16 pt-6 sm:px-6 sm:pb-20 sm:pt-8">
        <AppImage
          alt={t('bandDetails.success.imageAlt')}
          className="h-auto w-full max-w-[492px] select-none"
          height={343}
          loading="eager"
          src="/images/confirm-reservation.png"
          width={492}
        />

        <div className="mt-7 flex w-full flex-col items-center gap-3 text-center sm:mt-9">
          <p className="font-cairo text-[18px] font-extrabold leading-8 text-[#1B9F99] sm:text-[21px]">
            {t('bandDetails.success.eyebrow')}
          </p>
          <h1 className="font-sans text-[clamp(1.75rem,4vw,2.4375rem)] font-bold leading-[1.55] tracking-[-0.6px] text-[#244B59]">
            {t('bandDetails.success.title')}
          </h1>
          <p className="max-w-[492px] font-cairo text-[13px] leading-[26px] text-[#80979F] sm:leading-[30px]">
            {t('bandDetails.success.description')}
          </p>

          {booking ? (
            <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-full border border-[#D8ECE9] bg-[#EDF8F6] px-5 py-2 text-[12px] text-[#277C7A] sm:text-[13px]">
              <span>
                {t('bandDetails.success.reference')}:{' '}
                <strong className="font-bold tracking-[0.04em]">
                  {formatBookingReference(booking.id)}
                </strong>
              </span>
              {totalPrice !== null ? (
                <span>
                  {t('bandDetails.success.total')}:{' '}
                  <strong className="font-bold">
                    ${new Intl.NumberFormat(locale).format(totalPrice)}
                  </strong>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        <section
          aria-labelledby="band-success-next-steps"
          className="relative mt-10 w-full rounded-[23px] border border-[#DFE8E9] bg-white/[0.38] px-4 pb-6 pt-9 text-center sm:mt-14 sm:px-[28px] sm:pb-[22px] sm:pt-[36px]"
        >
          <h2
            className="absolute -top-[18px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E3ECEA] bg-[#F4F7F6] px-[26px] py-[5px] font-cairo text-[14px] font-extrabold leading-6 text-[#277C7A] sm:text-[16px]"
            id="band-success-next-steps"
          >
            {t('bandDetails.success.stepsTitle')}
          </h2>

          <ol
            aria-label={t('bandDetails.success.stepsLabel')}
            className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-center sm:gap-0"
          >
            {nextSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <li
                  aria-current={step.tone === 'current' ? 'step' : undefined}
                  className="relative flex min-h-11 min-w-0 flex-1 items-center gap-3 text-start sm:flex-col sm:items-center sm:gap-2 sm:text-center"
                  key={step.id}
                >
                  {index < nextSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute start-1/2 top-6 z-0 hidden h-0.5 w-full -translate-y-1/2 sm:block',
                        index === 0
                          ? 'bg-gradient-to-l from-[#1BA6A0] to-[#A0D9D2]'
                          : 'bg-[#DFE6E8]',
                      ].join(' ')}
                    />
                  ) : null}

                  <span
                    className={[
                      'relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border',
                      circleToneClasses[step.tone],
                    ].join(' ')}
                  >
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </span>

                  <div className="min-w-0">
                    <p className="font-sans text-[13px] font-bold leading-5 text-[#244B59]">
                      {t(`bandDetails.success.steps.${step.id}.title`)}
                    </p>
                    {step.tone === 'current' ? (
                      <span className="mt-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#F1E6CF] bg-[#FAF3E5] px-2.5 py-0.5 font-cairo text-[9px] font-semibold leading-3 text-[#A58139] sm:text-[8px]">
                        <span
                          aria-hidden="true"
                          className="size-1 rounded-full bg-[#D6A342]"
                        />
                        {t(`bandDetails.success.steps.${step.id}.note`)}
                      </span>
                    ) : (
                      <p className="mt-0.5 font-cairo text-[10px] leading-4 text-[#94A7AD] sm:text-[9px]">
                        {t(`bandDetails.success.steps.${step.id}.note`)}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <div className="mt-8 flex w-full max-w-[388px] flex-col items-stretch justify-center gap-3 sm:mt-14 sm:flex-row sm:gap-6">
          <Link
            className="inline-flex min-h-11 w-full items-center justify-center rounded-[12px] bg-[#19AAA5] px-5 py-2.5 font-sans text-[15px] font-normal leading-4 text-white transition-colors hover:bg-[#159892] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19AAA5] sm:w-[182px]"
            to={PUBLIC_ROUTES.reservations}
          >
            {t('bandDetails.success.actions.reservations')}
          </Link>
          <Link
            className="inline-flex min-h-11 w-full items-center justify-center rounded-[12px] border border-[#19AAA5] px-5 py-2.5 font-sans text-[15px] font-normal leading-4 text-[#19AAA5] transition-colors hover:bg-[#19AAA5]/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#19AAA5] sm:w-[182px]"
            to={PUBLIC_ROUTES.home}
          >
            {t('bandDetails.success.actions.home')}
          </Link>
        </div>
      </div>
    </div>
  )
}
