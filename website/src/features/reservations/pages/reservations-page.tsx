import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CalendarCheck2 } from 'lucide-react'
import {
  getReservationPaymentRoute,
  PUBLIC_ROUTES,
} from '@/app/router/routes'
import { Reveal } from '@/shared/components/motion'
import { buttonSecondary } from '@/shared/styles/classes'
import { isApiError } from '@/shared/api'
import { CancelReservationModal } from '../components/cancel-reservation-modal'
import { ReservationCard } from '../components/reservation-card'
import type { ReservationAction } from '../components/reservation-card'
import { ReservationTabs } from '../components/reservation-tabs'
import type {
  Reservation,
  ReservationFilter,
} from '../data/reservations-content'
import { useCancelReservationMutation, useReservations } from '../hooks/use-reservations'

interface ActionNotice {
  action: ReservationAction
  reservationId: string
  message?: string
}

export function ReservationsPage() {
  const { t } = useTranslation('common')
  const navigate = useNavigate()
  const [activeFilter, setActiveFilter] = useState<ReservationFilter>('all')
  const [notice, setNotice] = useState<ActionNotice | null>(null)
  const [cancelTarget, setCancelTarget] = useState<Reservation | null>(null)
  const [cancelError, setCancelError] = useState<string | null>(null)
  const {
    data: reservations = [],
    isError,
    isLoading,
    refetch,
  } = useReservations()
  const cancelReservation = useCancelReservationMutation()

  const visibleReservations = useMemo(() => {
    if (activeFilter === 'all') return reservations
    return reservations.filter((reservation) => reservation.status === activeFilter)
  }, [activeFilter, reservations])

  const handleFilterChange = (filter: ReservationFilter) => {
    setActiveFilter(filter)
    setNotice(null)
  }

  const handleAction = async (
    reservation: Reservation,
    action: ReservationAction,
  ) => {
    if (action === 'pay') {
      setNotice(null)
      navigate(getReservationPaymentRoute(reservation.id))
      return
    }

    if (action === 'cancel') {
      setNotice(null)
      setCancelError(null)
      setCancelTarget(reservation)
      return
    }

    setNotice({
      action,
      reservationId: reservation.id,
      message: t('reservations.actions.confirmNotice'),
    })
  }

  const closeCancelModal = () => {
    if (cancelReservation.isPending) return
    setCancelTarget(null)
    setCancelError(null)
  }

  const handleConfirmCancel = async () => {
    if (!cancelTarget) return

    setCancelError(null)
    try {
      await cancelReservation.mutateAsync(cancelTarget.id)
      setNotice({
        action: 'cancel',
        reservationId: cancelTarget.id,
        message: t('reservations.actions.cancelSuccess'),
      })
      setCancelTarget(null)
    } catch (error: unknown) {
      setCancelError(isApiError(error) ? error.message : t('errors.generic'))
    }
  }

  return (
    <div className="min-h-full">
      <div className="mx-auto w-full max-w-[1085px] px-4 pb-20 pt-10 sm:px-6 lg:pt-14">
        <Reveal distance={16}>
          <header className="flex items-center justify-start gap-4">
            <div className="text-start">
              <h1 className="text-[clamp(1.875rem,4vw,2.3125rem)] font-normal leading-[1.5] tracking-[-1.5px] text-[#173F49]">
                {t('reservations.title')}
              </h1>
              <p className="text-[15px] leading-6 text-[#84999E] sm:text-[16px]">
                {t('reservations.subtitle')}
              </p>
            </div>
            <span className="flex size-[62px] shrink-0 items-center justify-center rounded-[17px] bg-[#E7F7F5] text-[#1FB3AE]">
              <CalendarCheck2 aria-hidden="true" size={29} strokeWidth={1.8} />
            </span>
          </header>
        </Reveal>

        <Reveal className="mt-8" distance={16}>
          <ReservationTabs activeFilter={activeFilter} onChange={handleFilterChange} />
        </Reveal>

        <div className="mt-6 space-y-6" id="reservations-list">
          {isError ? (
            <div className="rounded-[20px] border border-[#E4EBE9] bg-white/[0.92] p-8 text-start shadow-[0_8px_24px_rgba(24,63,73,0.043)]">
              <p className="text-[15px] leading-7 text-[#84999E]">
                {t('reservations.loadError')}
              </p>
              <button
                className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1AA7A1] px-6 text-sm font-bold text-white transition-colors hover:bg-[#17938e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1]"
                onClick={() => {
                  void refetch()
                }}
                type="button"
              >
                {t('reservations.retry')}
              </button>
            </div>
          ) : isLoading ? (
            <div className="rounded-[20px] border border-[#E4EBE9] bg-white/[0.92] p-8 text-start shadow-[0_8px_24px_rgba(24,63,73,0.043)]">
              <p className="text-[15px] leading-7 text-[#84999E]">{t('common.loading')}</p>
            </div>
          ) : visibleReservations.length === 0 ? (
            <div className="rounded-[20px] border border-[#E4EBE9] bg-white/[0.92] p-8 text-start shadow-[0_8px_24px_rgba(24,63,73,0.043)]">
              <p className="text-[15px] leading-7 text-[#84999E]">
                {t('reservations.empty')}
              </p>
              <Link className={`${buttonSecondary} mt-4`} to={PUBLIC_ROUTES.packages}>
                {t('reservations.browse')}
              </Link>
            </div>
          ) : (
            visibleReservations.map((reservation) => (
              <Reveal distance={20} key={reservation.id}>
                <ReservationCard
                  actionNotice={
                    notice?.reservationId === reservation.id
                      ? notice.message ??
                        t(
                          notice.action === 'confirm'
                            ? 'reservations.actions.confirmNotice'
                            : 'reservations.actions.cancelNotice',
                        )
                      : undefined
                  }
                  onAction={(action) => {
                    void handleAction(reservation, action)
                  }}
                  reservation={reservation}
                />
              </Reveal>
            ))
          )}
        </div>
      </div>

      <CancelReservationModal
        error={cancelError}
        isPending={cancelReservation.isPending}
        onClose={closeCancelModal}
        onConfirm={() => {
          void handleConfirmCancel()
        }}
        open={cancelTarget !== null}
        reservation={cancelTarget}
      />
    </div>
  )
}
