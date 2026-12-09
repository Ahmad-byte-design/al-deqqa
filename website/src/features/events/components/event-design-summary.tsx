import { CalendarDays, Clock3, MapPin, Music2 } from 'lucide-react'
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
  const deposit = Math.round(total * 0.2)
  const remaining = Math.max(total - deposit, 0)

  return (
    <aside
      aria-labelledby="event-design-summary-title"
      className="relative overflow-hidden rounded-[22px] bg-[#204C5B] p-6 text-white shadow-[0_16px_35px_rgba(32,76,91,0.08)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-24 size-[208px] rounded-full border-[24px] border-white/[0.025]"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0 text-end">
          <p className="text-[14px] leading-5 text-[#AECAD0]">
            {t('events.design.flow.summary.eyebrow')}
          </p>
          <h2
            className="mt-1 text-[20px] font-bold leading-7 text-white"
            id="event-design-summary-title"
          >
            {t('events.design.flow.summary.title')}
          </h2>
        </div>
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-white/5 text-[#FFBD46]">
          <Music2 aria-hidden="true" className="size-5" />
        </span>
      </div>

      <div className="relative mt-5 rounded-[12px] border border-white/10 bg-white/[0.04] px-3 py-3">
        <p className="text-end text-[16px] font-bold leading-6 text-white">
          {band?.name?.trim() || occasionLabel || t('events.design.flow.summary.title')}
        </p>
        <p className="mt-1 text-end text-[14px] leading-5 text-[#B4CDD3]">
          <span className="font-medium">{selectedPerformances.length}</span>{' '}
          {t('events.design.flow.summary.performancesCount', { count: selectedPerformances.length })}
          {totalMinutes > 0 ? (
            <>
              <span className="mx-1">·</span>
              <span className="font-medium">{totalMinutes}</span>{' '}
              {t('events.design.flow.summary.minutes')}
            </>
          ) : null}
        </p>
      </div>

      <dl className="relative mt-5 space-y-3 border-b border-white/10 pb-5 text-[14px] text-[#BED3D8]">
        <div className="flex items-center justify-end gap-2">
          <dd>{draft.eventDate || t('events.design.flow.summary.scheduleLater')}</dd>
          <dt className="sr-only">{t('events.design.flow.summary.schedule')}</dt>
          <CalendarDays aria-hidden="true" className="size-4 text-[#82B8BD]" />
        </div>
        <div className="flex items-center justify-end gap-2">
          <dd>{draft.startTime || t('events.design.flow.summary.scheduleLater')}</dd>
          <dt className="sr-only">{t('events.design.flow.summary.schedule')}</dt>
          <Clock3 aria-hidden="true" className="size-4 text-[#82B8BD]" />
        </div>
        <div className="flex items-center justify-end gap-2">
          <dd className="line-clamp-1 text-end">{draft.venueAddress || occasionLabel || t('events.design.flow.summary.notSelected')}</dd>
          <dt className="sr-only">{t('events.design.flow.details.placeTitle')}</dt>
          <MapPin aria-hidden="true" className="size-4 shrink-0 text-[#82B8BD]" />
        </div>
      </dl>

      <div className="relative mt-5 space-y-2">
        {selectedPerformances.length > 0 ? (
          <ul className="space-y-2">
            {selectedPerformances.map((performance) => {
              const price = apiNumber(performance.estimatedPrice)
              return (
                <li
                  className="flex items-center justify-between gap-4 text-[14px]"
                  key={performance.id}
                >
                  <span className="font-normal text-white">
                    {price !== null ? formatMoney(price) : '—'}
                  </span>
                  <span className="min-w-0 truncate text-end text-[#C1D6DB]">
                    {performance.name}
                  </span>
                </li>
              )
            })}
          </ul>
        ) : null}

        {band?.name ? (
          <div className="flex items-center justify-between gap-4 text-[14px]">
            <span className="font-normal text-white">
              {bandPrice !== null ? formatMoney(bandPrice) : '—'}
            </span>
            <span className="min-w-0 truncate text-end text-[#C1D6DB]">
              {band.name}
            </span>
          </div>
        ) : null}

        {!selectedPerformances.length && !band?.name ? (
          <p className="text-end text-sm leading-6 text-[#BED3D8]">
            {t('events.design.flow.summary.notSelected')}
          </p>
        ) : null}
      </div>

      <div className="relative mt-5 border-t border-white/10 pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[30px] font-extrabold leading-9 text-[#FFBC41]">
            {hasTotal ? formatMoney(total) : '—'}
          </p>
          <p className="text-[16px] font-bold leading-6 text-white">
            {t('events.design.flow.summary.totalEstimated')}
          </p>
        </div>

        <div className="mt-4 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[20px] font-bold leading-7 text-[#FFBC41]">
              {hasTotal ? formatMoney(deposit) : '—'}
            </p>
            <p className="text-[14px] font-bold text-white">
              {t('bandDetails.occasion.summary.deposit')}{' '}
              <span className="font-bold text-[#B0CDD3]">(20%)</span>
            </p>
          </div>
          <div className="mt-2 flex items-center justify-between gap-4 text-[14px] text-[#B0CDD3]">
            <span>{hasTotal ? formatMoney(remaining) : '—'}</span>
            <span>{t('bandDetails.occasion.summary.remaining', { defaultValue: 'المبلغ المتبقي' })}</span>
          </div>
        </div>

        <p className="mt-4 text-end text-[14px] leading-[23px] text-[#BED3D8]">
          {t('events.design.flow.summary.totalNote')}
        </p>
      </div>
    </aside>
  )
}
