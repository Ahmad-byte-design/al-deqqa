import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { AlertTriangle, CalendarDays, Clock } from 'lucide-react'
import { Modal } from '@/shared/components/ui/modal'
import { formatBookingDate } from '@/shared/lib/booking'
import type { Reservation } from '../data/reservations-content'

interface CancelReservationModalProps {
  error?: string | null
  isPending: boolean
  onClose: () => void
  onConfirm: () => void
  open: boolean
  reservation: Reservation | null
}

/** Asks the customer to confirm before a booking request is cancelled. */
export function CancelReservationModal({
  error,
  isPending,
  onClose,
  onConfirm,
  open,
  reservation,
}: CancelReservationModalProps) {
  const { i18n, t } = useTranslation('common')
  const titleId = useId()
  const descriptionId = useId()
  const locale = i18n.language?.toLowerCase().startsWith('ar')
    ? 'ar-EG'
    : 'en-US'

  if (!reservation) return null

  const bandName = reservation.bandName ?? t(reservation.bandNameKey)
  const date = reservation.date
    ? formatBookingDate(reservation.date, locale)
    : t(reservation.dateKey)
  const time = reservation.time ?? t(reservation.timeKey)

  return (
    <Modal
      closeLabel={t('reservations.cancelConfirm.close')}
      contentClassName="px-6 py-8 sm:px-8"
      describedBy={descriptionId}
      labelledBy={titleId}
      onClose={onClose}
      open={open}
      panelClassName="max-w-[520px] rounded-[24px]"
    >
      <div className="flex flex-col items-center text-center">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#FFF1F3] text-[#8E3448]">
          <AlertTriangle aria-hidden="true" size={26} strokeWidth={1.7} />
        </span>
        <h2
          className="mt-4 text-[24px] font-bold leading-[1.5] text-[#173F49]"
          id={titleId}
        >
          {t('reservations.cancelConfirm.title')}
        </h2>
        <p
          className="mt-2 max-w-[390px] text-[14px] leading-7 text-[#718A90]"
          id={descriptionId}
        >
          {t('reservations.cancelConfirm.description', { bandName })}
        </p>
      </div>

      <div className="mt-5 rounded-[12px] border border-[#E4EBE9] bg-[#F6FAF9] p-4 text-start">
        <p className="text-[15px] font-bold text-[#173F49]">{bandName}</p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#718A90]">
          <span className="inline-flex items-center gap-1.5">
            {date}
            <CalendarDays
              aria-hidden="true"
              className="shrink-0 text-[#1FB3AE]"
              size={16}
              strokeWidth={1.5}
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            {time}
            <Clock
              aria-hidden="true"
              className="shrink-0 text-[#1FB3AE]"
              size={16}
              strokeWidth={1.5}
            />
          </span>
        </div>
      </div>

      {error ? (
        <p
          className="mt-4 rounded-[10px] border border-[#F1D3D8] bg-[#FFF1F3] px-3 py-2 text-[12px] leading-5 text-[#8E3448]"
          role="status"
        >
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-[12px] border border-[#DCE7E5] bg-white px-5 py-2 text-[13px] font-bold text-[#255A66] transition-colors hover:bg-[#F4FBFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1FB3AE] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          onClick={onClose}
          type="button"
        >
          {t('reservations.cancelConfirm.keep')}
        </button>
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-[12px] bg-[#B34255] px-5 py-2 text-[13px] font-bold text-white shadow-[0_9px_20px_rgba(179,66,85,0.18)] transition-colors hover:bg-[#9d3748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B34255] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isPending}
          onClick={onConfirm}
          type="button"
        >
          {isPending
            ? t('common.loading')
            : t('reservations.cancelConfirm.confirm')}
        </button>
      </div>
    </Modal>
  )
}
