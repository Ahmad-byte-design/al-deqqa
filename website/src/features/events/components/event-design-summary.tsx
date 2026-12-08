import { CalendarDays, Music2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { apiNumber } from '@/shared/api'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import type { EventDesignDraft } from '../store/event-design-store'

interface EventDesignSummaryProps {
  draft: EventDesignDraft
  occasionLabel: string
  band: ApiBand | undefined
  performances: ApiPerformance[]
}

function formatMoney(value: number): string {
  return `$${new Intl.NumberFormat('en-US').format(value)}`
}

export function EventDesignSummary({
  draft,
  occasionLabel,
  band,
  performances,
}: EventDesignSummaryProps) {
  const { t } = useTranslation('common')
  const selectedPerformances = draft.selectedPerformanceIds
    .map((id) => performances.find((performance) => performance.id === id))
    .filter((performance): performance is ApiPerformance => Boolean(performance))

  const totalMinutes = selectedPerformances.reduce(
    (sum, item) => sum + (item.durationMinutes ?? 0),
    0,
  )
  const performancesTotal = selectedPerformances.reduce((sum, item) => {
    const price = apiNumber(item.estimatedPrice)
    return sum + (price ?? 0)
  }, 0)
  const bandPrice = apiNumber(band?.basePrice)
  const total = performancesTotal + (bandPrice ?? 0)
  const hasTotal = performancesTotal > 0 || bandPrice !== null

  return (
    <aside
      aria-labelledby="event-design-summary-title"
      className="relative overflow-hidden rounded-[26px] border border-[#376470] bg-[linear-gradient(135deg,#163C4D_0%,#1B4655_50%,#23535E_100%)] p-6 text-white shadow-[0_16px_38px_rgba(21,62,75,0.14)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-20 size-[192px] rounded-full border-[25px] border-white/[0.02]"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 text-right">
          <p className="text-[14px] leading-[23px] text-[#B8D1D5]">
            {t('events.design.flow.summary.eyebrow')}
          </p>
          <h2
            className="mt-1 text-[22px] font-medium leading-[33px] text-white"
            id="event-design-summary-title"
          >
            {t('events.design.flow.summary.title')}
          </h2>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/10 text-[#FFC15D]">
          <Music2 aria-hidden="true" className="size-6" />
        </span>
      </div>

      <div className="relative mt-6 rounded-[12px] border border-white/10 bg-white/[0.06] px-4 py-3 text-right text-[15px] text-[#D5E9E8]">
        <span className="font-medium">{selectedPerformances.length}</span>{' '}
        <span>{t('events.design.flow.summary.performancesCount', { count: selectedPerformances.length })}</span>
        {totalMinutes > 0 ? (
          <>
            <span className="mx-2 text-[#A8C7CC]">·</span>
            <span className="font-medium">{totalMinutes}</span>{' '}
            <span>{t('events.design.flow.summary.minutes')}</span>
          </>
        ) : null}
      </div>

      <div className="relative mt-5 space-y-4">
        {selectedPerformances.length > 0 ? (
          <ul className="space-y-4">
            {selectedPerformances.map((performance) => {
              const price = apiNumber(performance.estimatedPrice)
              return (
                <li
                  className="flex items-center justify-between gap-4"
                  key={performance.id}
                >
                  <span className="text-[18px] font-bold leading-7 text-[#FFC15D]">
                    {price !== null ? formatMoney(price) : '—'}
                  </span>
                  <span className="min-w-0 truncate text-right text-[16px] font-medium leading-6 text-white">
                    {performance.name}
                  </span>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="text-right text-sm leading-6 text-[#BFD4D8]">
            {t('events.design.flow.summary.notSelected')}
          </p>
        )}

        {band?.name ? (
          <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-4">
            <span className="text-[16px] font-bold text-[#FFC15D]">
              {bandPrice !== null ? formatMoney(bandPrice) : '—'}
            </span>
            <span className="min-w-0 truncate text-right text-sm text-[#D5E9E8]">
              {band.name}
            </span>
          </div>
        ) : null}
      </div>

      <div className="relative mt-6 border-t border-white/15 pt-5">
        <div className="flex items-end justify-between gap-4">
          <div className="text-left">
            <p className="text-[30px] font-medium leading-[45px] text-[#FFC15D]">
              {hasTotal ? formatMoney(total) : '—'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[18px] leading-7 text-white">
              {t('events.design.flow.summary.totalEstimated')}
            </p>
          </div>
        </div>
        <p className="mt-3 text-right text-[13px] leading-[22px] text-[#BFD4D8]">
          {t('events.design.flow.summary.totalNote')}
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 text-xs text-[#B9CFD2]">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays aria-hidden="true" className="size-4" />
            {draft.eventDate && draft.startTime
              ? `${draft.eventDate} · ${draft.startTime}`
              : t('events.design.flow.summary.scheduleLater')}
          </span>
          <span className="truncate">{occasionLabel || t('events.design.flow.summary.notSelected')}</span>
        </div>
      </div>
    </aside>
  )
}
