import { CalendarDays, Music2, Users } from 'lucide-react'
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

export function EventDesignSummary({
  draft,
  occasionLabel,
  band,
  performances,
}: EventDesignSummaryProps) {
  const { t } = useTranslation('common')
  const price = apiNumber(band?.basePrice)
  const selectedPerformances = performances.filter((performance) =>
    draft.selectedPerformanceIds.includes(performance.id),
  )

  return (
    <aside
      aria-labelledby="event-design-summary-title"
      className="rounded-2xl bg-[#173F4B] p-5 text-white shadow-[0_12px_28px_rgba(27,62,73,0.12)] sm:p-6"
    >
      <p className="text-xs font-bold tracking-wide text-[#72D7CF]">
        {t('events.design.flow.summary.eyebrow')}
      </p>
      <h2
        className="mt-2 text-xl font-bold leading-7"
        id="event-design-summary-title"
      >
        {t('events.design.flow.summary.title')}
      </h2>

      <dl className="mt-5 space-y-4 text-sm">
        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
          <dd className="max-w-[65%] text-start font-semibold text-white">
            {occasionLabel || t('events.design.flow.summary.notSelected')}
          </dd>
          <dt className="shrink-0 text-[#B9CFD2]">
            {t('events.design.flow.summary.occasion')}
          </dt>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
          <dd className="max-w-[65%] text-start font-semibold text-white">
            {band?.name?.trim() || t('events.design.flow.summary.notSelected')}
          </dd>
          <dt className="shrink-0 text-[#B9CFD2]">
            {t('events.design.flow.summary.band')}
          </dt>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-3">
          <dd className="max-w-[65%] text-start font-semibold text-white">
            {selectedPerformances.length
              ? selectedPerformances.map((item) => item.name).join('، ')
              : t('events.design.flow.summary.notSelected')}
          </dd>
          <dt className="shrink-0 text-[#B9CFD2]">
            {t('events.design.flow.summary.performances')}
          </dt>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dd className="max-w-[65%] text-start font-semibold text-white">
            {draft.eventDate && draft.startTime
              ? `${draft.eventDate} · ${draft.startTime}`
              : t('events.design.flow.summary.scheduleLater')}
          </dd>
          <dt className="flex shrink-0 items-center gap-1.5 text-[#B9CFD2]">
            <CalendarDays aria-hidden="true" className="size-4" />
            {t('events.design.flow.summary.schedule')}
          </dt>
        </div>
      </dl>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
        <p className="flex items-center gap-2 text-sm text-[#C6D9DB]">
          <Users aria-hidden="true" className="size-4" />
          {draft.guestCount || '—'}
          <span>{t('events.design.flow.summary.guests')}</span>
        </p>
        {price !== null ? (
          <p className="flex items-center gap-1.5 text-sm font-bold text-[#72D7CF]">
            <Music2 aria-hidden="true" className="size-4" />
            {t('events.design.flow.program.startingPrice', {
              price: new Intl.NumberFormat().format(price),
            })}
          </p>
        ) : null}
      </div>
    </aside>
  )
}
