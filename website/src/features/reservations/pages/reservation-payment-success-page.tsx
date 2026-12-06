import { useMemo } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  CalendarDays,
  Check,
  Clock,
  Flower2,
  Home,
  MapPin,
  Music2,
  Wallet,
} from 'lucide-react'
import {
  getReservationPaymentRoute,
  PUBLIC_ROUTES,
} from '@/app/router/routes'
import { apiNumber, resolveApiMediaUrl } from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { LinkButton } from '@/shared/components/link-button'
import { useBookingDetail } from '@/shared/hooks/use-booking-detail'
import {
  formatBookingClockTime,
  formatBookingDate,
  formatBookingReference,
} from '@/shared/lib/booking'
import { useBookingBand } from '../hooks/use-booking-band'
import { useBookingPayments } from '../hooks/use-reservation-payment'

const FALLBACK_BAND_IMAGE = '/images/home/bands/leiali-al-sham.png'

type PaymentMethodId = 'sham' | 'syriatel'

interface SuccessLocationState {
  paymentMethod?: PaymentMethodId
}

function formatMoney(value: number) {
  return `$${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value)}`
}

function SuccessLoading() {
  const { t } = useTranslation('common')

  return (
    <div
      aria-busy="true"
      aria-label={t('reservations.paymentSuccess.loading')}
      className="min-h-full"
      role="status"
    >
      <div className="mx-auto flex w-full max-w-[620px] flex-col items-center px-4 pb-16 pt-10 sm:px-6">
        <div className="size-[108px] animate-pulse rounded-[40px] bg-[#CFE9E3]" />
        <div className="mt-8 h-8 w-64 animate-pulse rounded-full bg-white/80" />
        <div className="mt-3 h-4 w-48 animate-pulse rounded-full bg-white/70" />
        <div className="mt-8 h-[379px] w-full animate-pulse rounded-[20px] bg-white/80" />
        <span className="sr-only">{t('reservations.paymentSuccess.loading')}</span>
      </div>
    </div>
  )
}

interface SuccessStatusPanelProps {
  description: string
  title: string
}

function SuccessStatusPanel({ description, title }: SuccessStatusPanelProps) {
  const { t } = useTranslation('common')

  return (
    <div className="min-h-full">
      <div className="mx-auto flex w-full max-w-[820px] flex-col items-center px-4 py-20 text-center sm:px-6">
        <span className="flex size-[63px] items-center justify-center rounded-[17px] bg-[#E7F7F5] text-[#1FB3AE]">
          <Wallet aria-hidden="true" size={29} strokeWidth={1.8} />
        </span>
        <h1 className="mt-6 text-[24px] font-medium leading-9 text-[#173F49]">
          {title}
        </h1>
        <p className="mt-3 max-w-[460px] text-[15px] leading-7 text-[#84999E]">
          {description}
        </p>
        <Link
          className="mt-7 inline-flex min-h-11 items-center justify-center rounded-[13px] border border-[#119B98] px-6 text-[14px] text-[#123F49] transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1]"
          to={PUBLIC_ROUTES.reservations}
        >
          {t('reservations.payment.backToReservations')}
        </Link>
      </div>
    </div>
  )
}

function SuccessMark() {
  return (
    <div aria-hidden="true" className="relative flex size-[108px] items-center justify-center">
      <span className="absolute inset-0 rounded-[40px] bg-[#22B7AC] shadow-[0_0_0_10px_#E2F6EF,0_0_0_21px_#ECF6F1]" />
      <span className="absolute left-[16px] top-[18px] h-[12px] w-[5px] -rotate-[28deg] rounded-[2px] bg-[#D6AB51]" />
      <span className="absolute right-[24px] top-[67px] h-[12px] w-[5px] rotate-[48deg] rounded-[2px] bg-[#67C3B4]" />
      <span className="absolute right-[57px] top-[2px] h-2 w-[5px] rotate-[28deg] rounded-[2px] bg-[#D6AB51]" />
      <span className="absolute bottom-[10px] left-[50px] size-[7px] rotate-[28deg] rounded-[3.5px] bg-[#78BCB7]" />
      <span className="absolute right-[2px] top-[28px] size-[5px] rotate-[28deg] rounded-[2.5px] bg-[#D6AB51]" />
      <span className="absolute left-[1px] top-[67px] size-[5px] rotate-[28deg] rounded-[2.5px] bg-[#D6AB51]" />
      <span className="relative flex size-[108px] items-center justify-center rounded-[40px] bg-[#22B7AC]">
        <Check className="text-white" size={46} strokeWidth={3.1} />
      </span>
    </div>
  )
}

/** Post-payment confirmation for a paid reservation deposit. */
export function ReservationPaymentSuccessPage() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const location = useLocation()
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const state = location.state as SuccessLocationState | null
  const paymentMethod: PaymentMethodId =
    state?.paymentMethod === 'syriatel' ? 'syriatel' : 'sham'

  const bookingQuery = useBookingDetail(bookingId)
  const booking = bookingQuery.data
  const paymentsQuery = useBookingPayments(bookingId)
  const bandQuery = useBookingBand(booking?.bandId)

  const payments = paymentsQuery.data ?? []
  const paidDepositPayment = payments.find(
    (payment) => payment.paymentType === 'deposit' && payment.status === 'paid',
  )
  const totalPaid = payments
    .filter((payment) => payment.status === 'paid')
    .reduce((sum, payment) => sum + (apiNumber(payment.amount) ?? 0), 0)

  const total = apiNumber(booking?.totalPrice) ?? 0
  const depositPaid =
    apiNumber(paidDepositPayment?.amount) ?? apiNumber(booking?.depositAmount) ?? 0
  const remaining = Math.max(0, total - totalPaid)

  const bandName =
    bandQuery.data?.name?.trim() || t('reservations.payment.bandFallback')
  const bandImage = useMemo(() => {
    const mediaUrl = bandQuery.data?.media?.find(
      (item) => Boolean(item.mediaUrl) && item.mediaType !== 'video',
    )?.mediaUrl

    return mediaUrl ? resolveApiMediaUrl(mediaUrl) : FALLBACK_BAND_IMAGE
  }, [bandQuery.data])

  if (bookingQuery.isLoading || paymentsQuery.isLoading) {
    return <SuccessLoading />
  }

  if (bookingQuery.isError || paymentsQuery.isError) {
    return (
      <SuccessStatusPanel
        description={t('reservations.paymentSuccess.loadError')}
        title={t('reservations.paymentSuccess.loadErrorTitle')}
      />
    )
  }

  if (!booking) {
    return <NotFoundPage />
  }

  if (!paidDepositPayment) {
    return <Navigate replace to={getReservationPaymentRoute(booking.id)} />
  }

  const paymentMethodName = t(`reservations.payment.methods.${paymentMethod}.name`)

  return (
    <div className="relative min-h-full overflow-hidden" dir="rtl">
      <Flower2
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-24 hidden size-48 -rotate-12 text-[#E2EFEA] lg:block"
        strokeWidth={1}
      />
      <Flower2
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 bottom-16 hidden size-40 rotate-45 text-[#E5F1EE] lg:block"
        strokeWidth={1}
      />

      <div className="relative mx-auto flex w-full max-w-[620px] flex-col items-center px-4 pb-16 pt-8 sm:px-6 sm:pt-10">
        <SuccessMark />

        <div className="mt-8 flex w-full flex-col items-center gap-2 text-center">
          <h1
            className="text-[clamp(1.5rem,4vw,1.875rem)] font-medium leading-[40px] text-[#194650]"
            id="reservation-success-heading"
          >
            {t('reservations.paymentSuccess.title')}
          </h1>
          <p className="text-[16px] leading-6 text-[#249D94]">
            {t('reservations.paymentSuccess.subtitle')}
          </p>
          <p className="text-[14px] leading-[17px] text-[#8BA2A8]">
            {t('reservations.paymentSuccess.tagline')}
          </p>
        </div>

        <section
          aria-labelledby="reservation-success-heading"
          className="mt-6 w-full max-w-[572px] rounded-[20px] border border-[#E0E9E7] bg-white px-4 pb-4 pt-5 shadow-[0_12px_35px_rgba(25,67,77,0.02)] sm:px-[30px] sm:pb-[11px] sm:pt-4"
        >
          <div className="flex items-center justify-between gap-3 pb-2">
            <p className="flex items-center gap-1.5 text-[11px] leading-4">
              <span className="text-[#94A6AA]">
                {t('reservations.paymentSuccess.reference')}
              </span>
              <span className="font-medium tracking-[0.04em] text-[#6C8990]">
                {formatBookingReference(booking.id)}
              </span>
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#EAF7EF] px-2.5 py-1.5 text-[11px] font-medium leading-3 text-[#239B7D]">
              <Check aria-hidden="true" size={15} strokeWidth={1.8} />
              {t('reservations.paymentSuccess.confirmedBadge')}
            </span>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <AppImage
              alt={bandName}
              className="h-[58px] w-[74px] shrink-0 rounded-[10px] object-cover"
              height={58}
              src={bandImage}
              width={74}
            />
            <div className="min-w-0 flex-1 text-start">
              <p className="text-[11px] leading-4 text-[#9BAEB1]">
                {t('reservations.paymentSuccess.bandEyebrow')}
              </p>
              <p className="truncate text-[16px] font-medium leading-6 text-[#194650]">
                {bandName}
              </p>
            </div>
            <span className="flex size-[44px] shrink-0 items-center justify-center rounded-[14px] bg-[#FAF4E6] text-[#B98A28]">
              <Music2 aria-hidden="true" size={22} strokeWidth={1.6} />
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 text-start">
                <dt className="text-[14px] leading-[17px] text-[#8FAEB5]">
                  {t('reservations.payment.summary.date')}
                </dt>
                <dd className="truncate text-[14px] leading-[17px] text-[#194650]">
                  {formatBookingDate(booking.eventDate, locale)}
                </dd>
              </div>
              <CalendarDays
                aria-hidden="true"
                className="shrink-0 text-[#A0BEC2]"
                size={19}
                strokeWidth={1.35}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 text-start">
                <dt className="text-[14px] leading-[17px] text-[#8FAEB5]">
                  {t('reservations.payment.summary.time')}
                </dt>
                <dd className="truncate text-[14px] leading-[17px] text-[#194650]">
                  {formatBookingClockTime(booking.startTime, locale)}
                </dd>
              </div>
              <Clock
                aria-hidden="true"
                className="shrink-0 text-[#A0BEC2]"
                size={19}
                strokeWidth={1.35}
              />
            </div>

            <div className="col-span-2 flex items-center justify-between gap-3">
              <div className="min-w-0 text-start">
                <dt className="text-[14px] leading-[17px] text-[#8FAEB5]">
                  {t('reservations.payment.summary.location')}
                </dt>
                <dd className="text-[14px] leading-[17px] text-[#194650]">
                  {booking.venueAddress}
                </dd>
              </div>
              <MapPin
                aria-hidden="true"
                className="shrink-0 text-[#A0BEC2]"
                size={19}
                strokeWidth={1.35}
              />
            </div>
          </dl>

          <div className="mt-4 flex items-center justify-between gap-4 rounded-[11px] border border-[#DCEEE6] bg-[#EEF8F4] px-4 py-3">
            <p className="flex items-baseline gap-1 whitespace-nowrap text-[#219C83]">
              <span className="text-[25px] font-medium leading-[38px]">
                {formatMoney(depositPaid)}
              </span>
              <span className="text-[11px] leading-4">
                {t('reservations.paymentSuccess.currency')}
              </span>
            </p>
            <div className="min-w-0 text-start">
              <p className="text-[16px] leading-6 text-[#418477]">
                {t('reservations.paymentSuccess.depositPaid')}
              </p>
              <p className="text-[11px] leading-4 text-[#88A79E]">
                {t('reservations.paymentSuccess.paidVia', {
                  method: paymentMethodName,
                })}
              </p>
            </div>
          </div>

          <div className="mt-1 flex items-center justify-between gap-3 px-1 py-3">
            <span className="whitespace-nowrap text-[16px] leading-6 text-[#597C83]">
              {formatMoney(remaining)}
            </span>
            <span className="text-start text-[14px] leading-[17px] text-[#8CA0A5]">
              {t('reservations.paymentSuccess.remainingNote')}
            </span>
          </div>
        </section>

        <div className="mt-4 flex w-full max-w-[572px] flex-col items-stretch justify-center gap-3 sm:flex-row sm:gap-3.5">
          <LinkButton
            className="w-full sm:flex-1"
            to={PUBLIC_ROUTES.reservations}
            variant="outline"
          >
            {t('reservations.paymentSuccess.actions.reservations')}
          </LinkButton>
          <LinkButton
            className="w-full sm:flex-1"
            to={PUBLIC_ROUTES.home}
            variant="primary"
          >
            <Home aria-hidden="true" size={19} strokeWidth={1.6} />
            {t('reservations.paymentSuccess.actions.home')}
          </LinkButton>
        </div>
      </div>
    </div>
  )
}
