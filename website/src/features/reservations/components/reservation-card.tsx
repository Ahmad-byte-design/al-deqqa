import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Check, ChevronDown, Clock, MapPin } from 'lucide-react'
import { AppImage } from '@/shared/components/app-image'
import { formatBookingDate } from '@/shared/lib/booking'
import {
  getReservationDeposit,
  type Reservation,
  type ReservationDesignValue,
  type ReservationStatus,
} from '../data/reservations-content'

export type ReservationAction = 'cancel' | 'confirm' | 'pay'

interface ReservationCardProps {
  actionNotice?: string
  onAction: (action: ReservationAction) => void
  reservation: Reservation
}

const statusStyles: Record<ReservationStatus, string> = {
  awaitingConfirmation: 'bg-[#E4F7F5] text-[#137F7D]',
  processing: 'bg-[#FFF4DC] text-[#A97418]',
  awaitingDeposit: 'bg-[#E8F2FF] text-[#2F6FD6]',
  confirmed: 'bg-[#1FB3AE] text-white',
  cancelled: 'bg-[#F5EDEF] text-[#8B6670]',
  expired: 'bg-[#F3F4F6] text-[#7B8794]',
}

const statusDotStyles: Record<ReservationStatus, string> = {
  awaitingConfirmation: 'bg-[#137F7D]',
  processing: 'bg-[#A97418]',
  awaitingDeposit: 'bg-[#4A8DFF]',
  confirmed: 'bg-white',
  cancelled: 'bg-[#8B6670]',
  expired: 'bg-[#9AA6B2]',
}

const statusLabelKeys: Record<ReservationStatus, string> = {
  awaitingConfirmation: 'reservations.statuses.awaitingConfirmation',
  processing: 'reservations.statuses.processing',
  awaitingDeposit: 'reservations.statuses.awaitingDeposit',
  confirmed: 'reservations.statuses.confirmed',
  cancelled: 'reservations.statuses.cancelled',
  expired: 'reservations.statuses.expired',
}

function formatPrice(value: number) {
  return `$${new Intl.NumberFormat('en-US').format(value)}`
}

export function ReservationCard({
  actionNotice,
  onAction,
  reservation,
}: ReservationCardProps) {
  const { i18n, t } = useTranslation('common')
  const [detailsOpen, setDetailsOpen] = useState(
    Boolean(reservation.design?.length),
  )
  const locale = i18n.language?.toLowerCase().startsWith('ar')
    ? 'ar-EG'
    : 'en-US'

  const formatDesignValues = (values: ReservationDesignValue[]) =>
    values
      .map((value) =>
        value.labelKey
          ? t(value.labelKey, {
              defaultValue: value.label ?? value.labelKey,
            })
          : value.label,
      )
      .filter((value): value is string => Boolean(value))
      .join('، ')

  const { status } = reservation
  const { deposit, remaining } = getReservationDeposit(
    reservation.price,
    reservation.deposit,
  )
  const displayPrice = formatPrice(reservation.price)
  const detailsId = `reservation-details-${reservation.id}`

  const canCancel =
    status === 'awaitingConfirmation' ||
    status === 'processing' ||
    status === 'awaitingDeposit'
  const canConfirm = status === 'awaitingConfirmation' || status === 'processing'
  const confirmDisabled = status === 'processing'
  const canPay = reservation.payable ?? status === 'awaitingDeposit'

  return (
    <article className="overflow-hidden rounded-[20px] border border-[#E4EBE9] bg-white/[0.92] shadow-[0_8px_24px_rgba(24,63,73,0.043)] lg:flex lg:min-h-[220px]">
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 text-start sm:p-6 lg:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-start gap-3">
            <h2 className="text-[20px] font-normal leading-[1.5] text-[#173F49] sm:text-[22px]">
              {reservation.bandName ?? t(reservation.bandNameKey)}
            </h2>
            <span
              className={[
                'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[12px] font-bold leading-[18px]',
                statusStyles[status],
              ].join(' ')}
            >
              <span
                aria-hidden="true"
                className={[
                  'size-[7px] shrink-0 rounded-full',
                  statusDotStyles[status],
                ].join(' ')}
              />
              {t(statusLabelKeys[status])}
            </span>
          </div>

          {status === 'awaitingConfirmation' ? (
            <p className="mt-3 inline-flex flex-wrap items-center justify-start gap-1.5 rounded-[9px] bg-[#EDF9F5] px-3 py-2 text-[12px] font-bold leading-[18px] text-[#287D68]">
              <Check aria-hidden="true" className="shrink-0" size={16} strokeWidth={1.8} />
              {t('reservations.notices.awaitingConfirmation')}
            </p>
          ) : null}

          {status === 'cancelled' ? (
            <p className="mt-3 inline-flex flex-wrap items-center justify-start gap-1.5 rounded-[9px] bg-[#FFF1F3] px-3 py-2 text-[12px] font-bold leading-[18px] text-[#8E3448]">
              {t('reservations.notices.cancelled')}
              {reservation.reasonKey || reservation.reason ? (
                <span className="font-bold">
                  {t('reservations.notices.reasonLabel')}{' '}
                  {reservation.reason ?? (reservation.reasonKey ? t(reservation.reasonKey) : '')}
                </span>
              ) : null}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-[13px] leading-5 text-[#718A90]">
          <span className="inline-flex items-center gap-1.5">
            {reservation.location ?? t(reservation.locationKey)}
            <MapPin aria-hidden="true" className="shrink-0 text-[#1FB3AE]" size={18} strokeWidth={1.5} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            {reservation.time ?? t(reservation.timeKey)}
            <Clock aria-hidden="true" className="shrink-0 text-[#1FB3AE]" size={18} strokeWidth={1.5} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            {reservation.date
              ? formatBookingDate(reservation.date, locale)
              : t(reservation.dateKey)}
            <CalendarDays
              aria-hidden="true"
              className="shrink-0 text-[#1FB3AE]"
              size={18}
              strokeWidth={1.5}
            />
          </span>
        </div>

        <div className="border-t border-[#EDF1F0] pt-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {canCancel || canPay ? (
              <div className="flex flex-wrap items-center justify-start gap-6">
                {canCancel ? (
                  <button
                    className="inline-flex min-h-11 items-center justify-center rounded-[12px] border border-[rgba(142,52,72,0.25)] px-4 py-2 text-[12px] font-bold leading-[18px] text-[#8E3448] transition-colors hover:bg-[#FFF1F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E3448] lg:min-h-[37px]"
                    onClick={() => onAction('cancel')}
                    type="button"
                  >
                    {t('reservations.actions.cancel')}
                  </button>
                ) : null}
                {canConfirm ? (
                  <button
                    className="inline-flex min-h-11 items-center justify-center rounded-[12px] bg-[#1FB3AE] px-4 py-2 text-[12px] font-bold leading-[18px] text-white shadow-[0_9px_20px_rgba(31,179,174,0.18)] transition-colors hover:bg-[#1aa39f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB3AE] disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-[#1FB3AE] lg:min-h-[37px]"
                    disabled={confirmDisabled}
                    onClick={() => onAction('confirm')}
                    type="button"
                  >
                    {t('reservations.actions.confirm')}
                  </button>
                ) : null}
                {canPay ? (
                  <button
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px] bg-[#1FB3AE] px-4 py-2 text-[12px] font-bold leading-[18px] text-white shadow-[0_9px_20px_rgba(31,179,174,0.18)] transition-colors hover:bg-[#1aa39f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB3AE] lg:min-h-[37px]"
                    onClick={() => onAction('pay')}
                    type="button"
                  >
                    {t('reservations.actions.pay')}
                  </button>
                ) : null}
              </div>
            ) : (
              <span aria-hidden="true" />
            )}

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-[12.8px] leading-[19px] text-[#84999E]">
                {t('reservations.priceLabel')}
              </span>
              <span className="text-[22px] font-bold leading-9 text-[#8E3448] sm:text-[24px]">
                {displayPrice}
              </span>
              <button
                aria-controls={detailsId}
                aria-expanded={detailsOpen}
                aria-label={t(
                  detailsOpen ? 'reservations.details.close' : 'reservations.details.open',
                )}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#DCE7E5] bg-white text-[#255A66] transition-colors hover:bg-[#F4FBFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB3AE] lg:size-[38px]"
                onClick={() => setDetailsOpen((value) => !value)}
                type="button"
              >
                <ChevronDown
                  aria-hidden="true"
                  className={detailsOpen ? 'rotate-180 transition-transform' : 'transition-transform'}
                  size={19}
                  strokeWidth={1.6}
                />
              </button>
            </div>
          </div>
        </div>

        {detailsOpen ? (
          <div className="flex flex-col gap-3" id={detailsId}>
            <dl className="grid gap-3 rounded-[12px] bg-[#F6FAF9] p-4 text-[12px] sm:grid-cols-3">
              <div className="flex flex-col gap-1">
                <dt className="text-[#84999E]">{t('reservations.details.reference')}</dt>
                <dd className="font-bold text-[#173F49]">{reservation.reference}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[#84999E]">{t('reservations.details.deposit')}</dt>
                <dd className="font-bold text-[#173F49]">{formatPrice(deposit)}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-[#84999E]">{t('reservations.details.remaining')}</dt>
                <dd className="font-bold text-[#173F49]">{formatPrice(remaining)}</dd>
              </div>
            </dl>

            {reservation.design?.length ? (
              <section
                aria-labelledby={`${detailsId}-design`}
                className="rounded-[12px] border border-[#DCEAE7] bg-[#FBFEFD] p-4 text-[12px]"
              >
                <h3
                  className="mb-3 text-[14px] font-bold text-[#173F49]"
                  id={`${detailsId}-design`}
                >
                  {t('reservations.details.designTitle')}
                </h3>
                <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {reservation.design.map((row, index) => {
                    const value = formatDesignValues(row.values)
                    if (!value) return null

                    return (
                      <div
                        className="flex flex-col gap-1 border-b border-[#EDF3F1] pb-2 last:border-b-0"
                        key={`${row.labelKey}-${index}`}
                      >
                        <dt className="text-[#84999E]">
                          {t(row.labelKey, row.labelParams)}
                        </dt>
                        <dd className="font-bold leading-6 text-[#173F49]">
                          {value}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </section>
            ) : null}
          </div>
        ) : null}

        {actionNotice ? (
          <p
            className="rounded-[10px] border border-[#CDE9E5] bg-[#EDF8F5] px-3 py-2 text-[11px] leading-5 text-[#217C78]"
            role="status"
          >
            {actionNotice}
          </p>
        ) : null}
      </div>

      <div className="order-first lg:order-none lg:w-[340px] lg:shrink-0">
        <AppImage
          alt={reservation.image.alt ?? t(reservation.image.altKey)}
          className="h-52 w-full object-cover lg:h-full"
          height={reservation.image.height}
          src={reservation.image.src}
          width={reservation.image.width}
        />
      </div>
    </article>
  )
}
