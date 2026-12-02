import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CalendarCheck2 } from 'lucide-react'
import { PUBLIC_ROUTES } from '@/app/router/routes'
import { Reveal } from '@/shared/components/motion'
import { buttonSecondary } from '@/shared/styles/classes'
import { ReservationCard } from '../components/reservation-card'
import type { ReservationAction } from '../components/reservation-card'
import { ReservationTabs } from '../components/reservation-tabs'
import {
  getVisibleReservations,
  type ReservationFilter,
} from '../data/reservations-content'

interface ActionNotice {
  action: ReservationAction
  reservationId: string
}

export function ReservationsPage() {
  const { t } = useTranslation('common')
  const [activeFilter, setActiveFilter] = useState<ReservationFilter>('all')
  const [notice, setNotice] = useState<ActionNotice | null>(null)

  const visibleReservations = getVisibleReservations(activeFilter)

  const handleFilterChange = (filter: ReservationFilter) => {
    setActiveFilter(filter)
    setNotice(null)
  }

  const handleAction = (reservationId: string, action: ReservationAction) => {
    setNotice({ action, reservationId })
  }

  return (
    <div className="min-h-full bg-[#F4F6F6]">
      <div className="mx-auto w-full max-w-[1085px] px-4 pb-20 pt-10 sm:px-6 lg:pt-14">
        <Reveal distance={16}>
          <header className="flex items-center justify-end gap-4">
            <div className="text-end">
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
          {visibleReservations.length === 0 ? (
            <div className="rounded-[20px] border border-[#E4EBE9] bg-white/[0.92] p-8 text-end shadow-[0_8px_24px_rgba(24,63,73,0.043)]">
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
                      ? t(
                          notice.action === 'confirm'
                            ? 'reservations.actions.confirmNotice'
                            : 'reservations.actions.cancelNotice',
                        )
                      : undefined
                  }
                  onAction={(action) => handleAction(reservation.id, action)}
                  reservation={reservation}
                />
              </Reveal>
            ))
          )}
        </div>

        <p className="mt-10 text-end text-[11px] leading-5 text-[#84999E]">
          {t('reservations.sampleNotice')}
        </p>
      </div>
    </div>
  )
}
