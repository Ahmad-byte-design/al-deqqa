import { useTranslation } from 'react-i18next'
import {
  reservationFilters,
  type ReservationFilter,
} from '../data/reservations-content'

interface ReservationTabsProps {
  activeFilter: ReservationFilter
  onChange: (filter: ReservationFilter) => void
}

export function ReservationTabs({ activeFilter, onChange }: ReservationTabsProps) {
  const { t } = useTranslation('common')

  return (
    <div
      aria-label={t('reservations.tabs.label')}
      className="flex items-center gap-1 overflow-x-auto border-b border-[#E4EBE9] sm:gap-2"
      role="group"
    >
      {reservationFilters.map((filter) => {
        const active = filter.id === activeFilter

        return (
          <button
            aria-pressed={active}
            className={[
              'relative shrink-0 px-4 py-3 text-[15px] font-bold leading-6 transition-colors sm:px-5 sm:text-[16px]',
              active
                ? 'text-[#129894]'
                : 'text-[#748B90] hover:text-[#173F49]',
            ].join(' ')}
            key={filter.id}
            onClick={() => onChange(filter.id)}
            type="button"
          >
            {t(filter.labelKey)}
            {active ? (
              <span
                aria-hidden="true"
                className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-[#1FB3AE] sm:inset-x-5"
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
