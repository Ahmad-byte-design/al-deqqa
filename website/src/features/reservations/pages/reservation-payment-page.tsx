import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  MapPin,
  Music2,
  Wallet,
} from 'lucide-react'
import {
  getReservationPaymentSuccessRoute,
  PUBLIC_ROUTES,
} from '@/app/router/routes'
import {
  apiNumber,
  isApiError,
  resolveApiMediaUrl,
} from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { Reveal } from '@/shared/components/motion'
import { useBookingDetail } from '@/shared/hooks/use-booking-detail'
import {
  formatBookingClockTime,
  formatBookingDate,
  formatBookingReference,
} from '@/shared/lib/booking'
import { useBookingBand } from '../hooks/use-booking-band'
import {
  useBookingPayments,
  useCreatePaymentMutation,
} from '../hooks/use-reservation-payment'

const FALLBACK_BAND_IMAGE = '/images/home/bands/leiali-al-sham.png'

type PaymentMethodId = 'sham' | 'syriatel'

function formatMoney(value: number) {
  return `$${new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value)}`
}

function PaymentLoading() {
  const { t } = useTranslation('common')

  return (
    <div
      aria-busy="true"
      aria-label={t('reservations.payment.loading')}
      className="min-h-full"
      role="status"
    >
      <div className="mx-auto w-full max-w-[1230px] px-4 pb-16 pt-10 sm:px-6 lg:pt-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_435px]">
          <div className="h-[600px] animate-pulse rounded-[22px] bg-white/80" />
          <div className="h-[520px] animate-pulse rounded-[22px] bg-[#173F49]/20" />
        </div>
        <span className="sr-only">{t('reservations.payment.loading')}</span>
      </div>
    </div>
  )
}

interface PaymentStatusPanelProps {
  description: string
  title: string
}

function PaymentStatusPanel({ description, title }: PaymentStatusPanelProps) {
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

/** Deposit payment for a confirmed reservation. */
export function ReservationPaymentPage() {
  const { bookingId } = useParams<{ bookingId: string }>()
  const navigate = useNavigate()
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'

  const bookingQuery = useBookingDetail(bookingId)
  const booking = bookingQuery.data
  const paymentsQuery = useBookingPayments(bookingId)
  const bandQuery = useBookingBand(booking?.bandId)
  const createPayment = useCreatePaymentMutation(bookingId)

  const [method, setMethod] = useState<PaymentMethodId>('sham')
  const [agreed, setAgreed] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const payments = paymentsQuery.data ?? []
  const paidDeposit = payments.some(
    (payment) => payment.paymentType === 'deposit' && payment.status === 'paid',
  )
  const totalPaid = payments
    .filter((payment) => payment.status === 'paid')
    .reduce((sum, payment) => sum + (apiNumber(payment.amount) ?? 0), 0)

  const total = apiNumber(booking?.totalPrice) ?? 0
  const deposit = apiNumber(booking?.depositAmount) ?? 0
  const remaining = Math.max(0, total - totalPaid)

  const bandName =
    bandQuery.data?.name?.trim() || t('reservations.payment.bandFallback')
  const bandImage = useMemo(() => {
    const mediaUrl = bandQuery.data?.media?.find(
      (item) => Boolean(item.mediaUrl) && item.mediaType !== 'video',
    )?.mediaUrl

    return mediaUrl ? resolveApiMediaUrl(mediaUrl) : FALLBACK_BAND_IMAGE
  }, [bandQuery.data])

  if (bookingQuery.isLoading) {
    return <PaymentLoading />
  }

  if (bookingQuery.isError) {
    return (
      <PaymentStatusPanel
        description={t('reservations.payment.loadError')}
        title={t('reservations.payment.loadErrorTitle')}
      />
    )
  }

  if (!booking) {
    return <NotFoundPage />
  }

  if (paidDeposit) {
    return (
      <Navigate
        replace
        state={{ paymentMethod: method }}
        to={getReservationPaymentSuccessRoute(booking.id)}
      />
    )
  }

  if (booking.status !== 'awaiting_deposit' && booking.status !== 'confirmed') {
    return (
      <PaymentStatusPanel
        description={t('reservations.payment.notConfirmedMessage')}
        title={t('reservations.payment.notConfirmedTitle')}
      />
    )
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!agreed || createPayment.isPending) return

    setError(null)
    try {
      await createPayment.mutateAsync('deposit')
      navigate(getReservationPaymentSuccessRoute(booking.id), {
        state: { paymentMethod: method },
      })
    } catch (submitError: unknown) {
      if (isApiError(submitError)) {
        setError(
          submitError.status === 409
            ? t('reservations.payment.errors.conflict')
            : submitError.message,
        )
      } else {
        setError(t('reservations.payment.errors.generic'))
      }
    }
  }

  const paymentMethods: {
    id: PaymentMethodId
    name: string
    latin: string
    letter: string
    letterClass: string
  }[] = [
    {
      id: 'sham',
      name: t('reservations.payment.methods.sham.name'),
      latin: t('reservations.payment.methods.sham.latin'),
      letter: t('reservations.payment.methods.sham.letter'),
      letterClass: 'bg-[#263E78] text-white',
    },
    {
      id: 'syriatel',
      name: t('reservations.payment.methods.syriatel.name'),
      latin: t('reservations.payment.methods.syriatel.latin'),
      letter: t('reservations.payment.methods.syriatel.letter'),
      letterClass: 'bg-[#FFF1F2] text-[#C4293F]',
    },
  ]

  const summaryRows = [
    {
      id: 'date',
      label: t('reservations.payment.summary.date'),
      value: formatBookingDate(booking.eventDate, locale),
      Icon: CalendarDays,
    },
    {
      id: 'time',
      label: t('reservations.payment.summary.time'),
      value: formatBookingClockTime(booking.startTime, locale),
      Icon: Clock,
    },
    {
      id: 'location',
      label: t('reservations.payment.summary.location'),
      value: booking.venueAddress,
      Icon: MapPin,
    },
  ]

  return (
    <div className="min-h-full" dir="rtl">
      <div className="mx-auto w-full max-w-[1230px] px-4 pb-20 pt-10 sm:px-6 lg:pt-14">
        <Reveal distance={16}>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_435px]">
            <section
              aria-labelledby="reservation-payment-title"
              className="rounded-[22px] border border-[#E2EAE9] bg-white p-[clamp(1.25rem,3vw,1.85rem)] shadow-[0_10px_30px_rgba(24,63,73,0.055)]"
            >
              <header className="flex items-start justify-between gap-4">
                <div className="text-start">
                  <h1
                    className="text-[clamp(1.5rem,3vw,1.875rem)] font-medium leading-[1.5] text-[#173F49]"
                    id="reservation-payment-title"
                  >
                    {t('reservations.payment.title')}
                  </h1>
                  <p className="mt-1 text-[15px] leading-6 text-[#84999E] sm:text-[16px]">
                    {t('reservations.payment.subtitle')}
                  </p>
                </div>
                <span className="flex size-[62px] shrink-0 items-center justify-center rounded-[17px] bg-[#E7F7F5] text-[#1FB3AE]">
                  <Wallet aria-hidden="true" size={29} strokeWidth={1.8} />
                </span>
              </header>

              <form className="mt-8 flex flex-col gap-7" onSubmit={handleSubmit}>
                  <section aria-labelledby="payment-method-title">
                    <div className="flex items-center justify-start gap-3">
                      <span className="flex size-[43px] shrink-0 items-center justify-center rounded-[13px] bg-[#E7F7F5] text-[#129894]">
                        <CreditCard aria-hidden="true" size={20} strokeWidth={1.8} />
                      </span>
                      <div className="text-start">
                        <h2
                          className="text-[16px] font-medium leading-6 text-[#173F49]"
                          id="payment-method-title"
                        >
                          {t('reservations.payment.methodTitle')}
                        </h2>
                        <p className="text-[14px] leading-[17px] text-[#84999E]">
                          {t('reservations.payment.methodSubtitle')}
                        </p>
                      </div>
                    </div>

                    <div
                      aria-labelledby="payment-method-title"
                      className="mt-5 flex flex-col gap-3"
                      role="radiogroup"
                    >
                      {paymentMethods.map((paymentMethod) => {
                        const selected = method === paymentMethod.id

                        return (
                          <button
                            aria-checked={selected}
                            className={[
                              'flex w-full items-center gap-4 rounded-[14px] border p-4 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB3AE]',
                              selected
                                ? 'border-[#1FB3AE] bg-[#F1FBF9]'
                                : 'border-[#E2EAE9] bg-white hover:bg-[#F9FBFB]',
                            ].join(' ')}
                            key={paymentMethod.id}
                            onClick={() => setMethod(paymentMethod.id)}
                            role="radio"
                            type="button"
                          >
                            <span
                              aria-hidden="true"
                              className={[
                                'flex size-[19px] shrink-0 items-center justify-center rounded-full',
                                selected
                                  ? 'border-[5px] border-[#1FB3AE]'
                                  : 'border border-[#CBD9D7]',
                              ].join(' ')}
                            />
                            <span className="flex min-w-0 flex-1 flex-col text-start">
                              <span className="text-[16px] font-medium leading-6 text-[#173F49]">
                                {paymentMethod.name}
                              </span>
                              <span className="text-[14px] leading-[17px] text-[#84999E]">
                                {paymentMethod.latin}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={[
                                'flex size-[49px] shrink-0 items-center justify-center rounded-[13px] text-center font-bold',
                                paymentMethod.id === 'sham'
                                  ? 'text-[23px] leading-[34px]'
                                  : 'text-[16px] leading-6',
                                paymentMethod.letterClass,
                              ].join(' ')}
                            >
                              {paymentMethod.letter}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </section>

                  <div className="flex items-center justify-between gap-4 rounded-[13px] bg-[#F3F7F6] px-5 py-4">
                    <div className="text-start">
                      <p className="text-[16px] font-medium leading-6 text-[#173F49]">
                        {t('reservations.payment.amountDue')}
                      </p>
                      <p className="text-[14px] leading-[17px] text-[#84999E]">
                        {t('reservations.payment.depositNote')}
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-[29px] font-bold leading-[44px] text-[#8E3448]">
                      {formatMoney(deposit)}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4">
                    <p className="text-start text-[15px] leading-[22px] text-[#173F49]">
                      {t('reservations.payment.cancellation')}
                    </p>

                    <label className="flex cursor-pointer items-center justify-start gap-3 text-start">
                      <input
                        checked={agreed}
                        className="size-4 shrink-0 cursor-pointer rounded-[2.5px] border border-[#173F49] accent-[#1AA7A1]"
                        onChange={(event) => setAgreed(event.target.checked)}
                        type="checkbox"
                      />
                      <span className="text-[15px] leading-[22px] text-[#173F49]">
                        {t('reservations.payment.terms')}
                      </span>
                    </label>

                    {error ? (
                      <p
                        className="rounded-[10px] border border-[#F3C6CD] bg-[#FFF1F3] px-3 py-2 text-[13px] leading-5 text-[#8E3448]"
                        role="alert"
                      >
                        {error}
                      </p>
                    ) : null}

                    <button
                      className={[
                        'inline-flex min-h-[55px] w-full items-center justify-center gap-2.5 rounded-[15px] px-6 text-[16px] font-medium text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                        agreed && !createPayment.isPending
                          ? 'bg-[#1AA7A1] hover:bg-[#17938e] focus-visible:outline-[#1AA7A1]'
                          : 'cursor-not-allowed bg-[#686B6B] focus-visible:outline-[#686B6B]',
                      ].join(' ')}
                      disabled={!agreed || createPayment.isPending}
                      type="submit"
                    >
                      {createPayment.isPending ? (
                        <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      ) : (
                        <CreditCard aria-hidden="true" size={20} strokeWidth={1.8} />
                      )}
                      {createPayment.isPending
                        ? t('reservations.payment.submitting')
                        : t('reservations.payment.submit')}
                    </button>
                  </div>
                </form>
            </section>

            <aside className="overflow-hidden rounded-[22px] border border-[#173F49] bg-[#173F49] shadow-[0_10px_30px_rgba(24,63,73,0.055)]">
              <div className="relative h-[174px] w-full bg-[#123F49]">
                <AppImage
                  alt={bandName}
                  className="size-full object-cover"
                  height={174}
                  src={bandImage}
                  width={435}
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#173F49]/85 via-[#173F49]/20 to-transparent"
                />
                <span className="absolute bottom-3 start-5 rounded-full bg-black/25 px-3 py-1 text-[11px] leading-4 text-white backdrop-blur-sm">
                  {formatBookingReference(booking.id)}
                </span>
              </div>

              <div className="flex items-center gap-3 px-6 pb-5 pt-4">
                <span className="flex size-[43px] shrink-0 items-center justify-center rounded-[13px] bg-white/10 text-[#FFB322]">
                  <Music2 aria-hidden="true" size={20} strokeWidth={1.6} />
                </span>
                <div className="min-w-0 flex-1 text-start">
                  <p className="text-[11px] leading-4 text-[#9EC1C6]">
                    {t('reservations.payment.summary.bandLabel')}
                  </p>
                  <h2 className="truncate text-[20px] leading-8 text-white">
                    {bandName}
                  </h2>
                </div>
              </div>

              <div className="space-y-3 px-6 pb-5">
                {summaryRows.map(({ Icon, ...row }) => (
                  <div
                    className="flex items-center justify-between gap-3"
                    key={row.id}
                  >
                    <div className="min-w-0 text-start">
                      <p className="text-[14px] leading-[17px] text-[#9EC1C6]">
                        {row.label}
                      </p>
                      <p className="truncate text-[11px] leading-4 text-[#E5F0F1]">
                        {row.value}
                      </p>
                    </div>
                    <Icon
                      aria-hidden="true"
                      className="shrink-0 text-[#9EC1C6]"
                      size={20}
                      strokeWidth={1.5}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-4 bg-white/[0.055] px-6 py-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-start text-[14px] leading-[23px] text-[#BBD0D3]">
                    {t('reservations.payment.summary.total')}
                  </span>
                  <span className="text-[16px] font-medium leading-6 text-white">
                    {formatMoney(total)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-start text-[14px] leading-[23px] text-white">
                    {t('reservations.payment.summary.deposit')}
                    <span className="inline-flex items-center rounded bg-[#1FB3AE]/[0.14] px-1.5 py-0.5 text-[8px] leading-3 text-[#1FB3AE]">
                      {t('reservations.payment.summary.depositRate')}
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-[25px] font-medium leading-[38px] text-[#FFBC31]">
                    {formatMoney(deposit)}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-start text-[14px] leading-[17px] text-[#BBD0D3]">
                    {t('reservations.payment.summary.remaining')}
                  </span>
                  <span className="text-[16px] font-medium leading-6 text-white">
                    {formatMoney(remaining)}
                  </span>
                </div>
              </div>

              <p className="px-6 py-5 text-center text-[clamp(1rem,2.5vw,1.25rem)] leading-8 text-[#91ACB1]">
                {t('reservations.payment.summary.footerNote')}
              </p>
            </aside>
          </div>
        </Reveal>

        <p className="mt-6 flex items-center justify-center gap-2 text-center text-[12px] leading-5 text-[#84999E]">
          <Check aria-hidden="true" size={15} strokeWidth={2} />
          {t('reservations.payment.secureNote')}
        </p>
      </div>
    </div>
  )
}
