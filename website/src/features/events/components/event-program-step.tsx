import { useState } from 'react'
import { ArrowDown, ArrowUp, GripVertical, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { apiNumber } from '@/shared/api'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import { EventSegmentCustomizeDialog } from './event-segment-customize-dialog'
import type { PerformanceCustomization } from '../store/event-design-store'

interface EventProgramStepProps {
  bands: ApiBand[]
  performances: ApiPerformance[]
  selectedBandId: string
  selectedPerformanceIds: string[]
  selectedSongIds: string[]
  selectedAddonIds: string[]
  addonQuantities: Record<string, number>
  performanceCustomizations?: Record<string, PerformanceCustomization>
  onSelectBand: (band: ApiBand) => void
  onTogglePerformance: (id: string) => void
  onReorderPerformances?: (ids: string[]) => void
  onToggleSong: (id: string) => void
  onToggleAddon: (id: string) => void
  onChangeAddonQuantity: (id: string, quantity: number) => void
  onSavePerformanceCustomization?: (performanceId: string, value: PerformanceCustomization) => void
}


function formatPrice(value: number | null): string {
  if (value === null) return '—'
  return `$${new Intl.NumberFormat('en-US').format(value)}`
}

function getTimeLabel(startTime: string, index: number, performances: ApiPerformance[]) {
  if (!startTime || !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) return null
  const [hStr, mStr] = startTime.split(':')
  const h = Number(hStr)
  const m = Number(mStr)
  if (Number.isNaN(h) || Number.isNaN(m)) return null
  const base = h * 60 + m
  const offset = performances.slice(0, index).reduce((sum, p) => sum + (p.durationMinutes ?? 30), 0)
  const total = (base + offset) % (24 * 60)
  const hh = String(Math.floor(total / 60)).padStart(2, '0')
  const mm = String(total % 60).padStart(2, '0')
  return `${hh}:${mm}`
}

export function EventProgramStep({
  bands,
  performances,
  selectedBandId,
  selectedPerformanceIds,
  selectedSongIds: _selectedSongIds,
  selectedAddonIds,
  addonQuantities,
  performanceCustomizations = {},
  onSelectBand,
  onTogglePerformance,
  onReorderPerformances,
  onToggleSong: _onToggleSong,
  onToggleAddon,
  onChangeAddonQuantity,
  onSavePerformanceCustomization,
}: EventProgramStepProps) {
  const { t } = useTranslation('common')
  const [customizingPerformanceId, setCustomizingPerformanceId] = useState<string | null>(null)
  void onSelectBand
  void _selectedSongIds
  void _onToggleSong
  const selectedBand = bands.find((band) => band.id === selectedBandId)
  const selectedPerformances = selectedPerformanceIds
    .map((id) => performances.find((p) => p.id === id))
    .filter((p): p is ApiPerformance => Boolean(p))

  const move = (id: string, dir: -1 | 1) => {
    const idx = selectedPerformanceIds.indexOf(id)
    const nextIdx = idx + dir
    if (idx < 0 || nextIdx < 0 || nextIdx >= selectedPerformanceIds.length) return
    const next = [...selectedPerformanceIds]
    const item = next[idx]
    if (!item) return
    next.splice(idx, 1)
    next.splice(nextIdx, 0, item)
    onReorderPerformances?.(next)
  }

  return (
    <div className="flex flex-col gap-6">
     
      <section aria-labelledby="event-program-builder-title" className="flex flex-col gap-4">
       

        {selectedPerformances.length > 0 ? (
          <div className="flex flex-col gap-4">
            {selectedPerformances.map((performance, index) => {
              const price = apiNumber(performance.estimatedPrice)
              const time = getTimeLabel('', index, selectedPerformances)
              const duration = performance.durationMinutes ?? null
              const performers = performance.defaultPerformersCount ?? null
              return (
                <article
                  className="rounded-[24px] border border-[#E8E3DD] bg-white p-4 shadow-[0_5px_20px_rgba(40,89,103,0.016)] sm:p-5"
                  key={performance.id}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#F0ECE8] pb-3">
                    <div className="flex items-center gap-1 text-[#7A8E90]">
                      <button
                        aria-label={t('events.design.flow.program.moveUp')}
                        className="flex size-9 items-center justify-center rounded-lg transition hover:bg-[#F4F7F6] disabled:opacity-25"
                        disabled={index === 0}
                        onClick={() => move(performance.id, -1)}
                        type="button"
                      >
                        <ArrowUp className="size-4" />
                      </button>
                      <button
                        aria-label={t('events.design.flow.program.moveDown')}
                        className="flex size-9 items-center justify-center rounded-lg transition hover:bg-[#F4F7F6] disabled:opacity-25"
                        disabled={index === selectedPerformances.length - 1}
                        onClick={() => move(performance.id, 1)}
                        type="button"
                      >
                        <ArrowDown className="size-4" />
                      </button>
                      <span className="ms-1 flex size-8 items-center justify-center text-[#91A6A7]">
                        <GripVertical className="size-4" />
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {time ? <span className="text-[14px] leading-[23px] text-[#285967]">{t('events.design.flow.program.timeLabel', { time })}</span> : null}
                      <span className="flex size-7 items-center justify-center rounded-full bg-[#E6F3EF] text-[13px] font-medium text-[#285967]">{index + 1}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" >
                    <div className="flex min-w-0   flex-col gap-3 sm:flex-row sm:items-center sm:justify-end" dir='ltr'>
                      <div className="order-2 min-w-0 text-right sm:order-1">
                        <p className="text-[14px] leading-[23px] text-[#33867F]">{t('events.design.flow.program.liveShow')}</p>
                        <h3 className="mt-1 text-[25px] font-medium leading-[38px] text-[#285967]">{performance.name}</h3>
                        <p className="mt-1 flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-[13px] leading-5 text-[#657B80]">
                          {performers !== null ? <span>{t('events.design.flow.program.performersCount', { count: performers })}</span> : null}
                          {performers !== null && duration !== null ? <span aria-hidden="true">·</span> : null}
                          {duration !== null ? <span>{t('events.design.flow.program.minutesCount', { count: duration })}</span> : null}
                        </p>
                      </div>
                      <div className="order-1 flex size-[112px] shrink-0 items-center justify-center self-end rounded-[16px] bg-[#E7F2EE] text-[#2B8C86] sm:order-2">
                        <Sparkles aria-hidden="true" className="size-10" />
                      </div>
                    </div>

                    <div className="shrink-0 text-left sm:min-w-[90px]">
                      <p className="text-[13px] leading-5 text-[#788386]">{t('events.design.flow.program.estimatedLabel')}</p>
                      <p className="mt-1 text-[25px] font-medium leading-[38px] text-[#89394F]" dir="ltr">{formatPrice(price)}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F3EFEB] pt-4">
                    <button
                      className="inline-flex min-h-11 items-center justify-center rounded-[12px] px-2 text-[14px] leading-[23px] text-[#8E4555] transition hover:bg-[#FFF5F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4555]"
                      onClick={() => onTogglePerformance(performance.id)}
                      type="button"
                    >
                      {t('events.design.flow.program.removeSegment')}
                    </button>
                    <button
                      className="inline-flex min-h-11 items-center justify-center rounded-[12px] border border-[#94B3B5] px-5 text-[14px] font-medium text-[#285967] transition hover:bg-[#F7FAFA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]"
                      onClick={() => setCustomizingPerformanceId(performance.id)}
                      type="button"
                    >
                      {t('events.design.flow.program.customizeSegment')}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-[20px] border border-dashed border-[#CFDADC] bg-[#FAFCFC] px-6 py-8 text-center text-sm leading-6 text-[#74878F]">
            {t('events.design.flow.program.noPerformancesSelected')}
          </div>
        )}
 
      </section>
 

      <EventSegmentCustomizeDialog
        open={customizingPerformanceId !== null}
        performance={performances.find((p) => p.id === customizingPerformanceId) ?? null}
        band={selectedBand}
        value={customizingPerformanceId ? performanceCustomizations[customizingPerformanceId] : undefined}
        selectedAddonIds={selectedAddonIds}
        addonQuantities={addonQuantities}
        onClose={() => setCustomizingPerformanceId(null)}
        onSave={(value) => {
          if (customizingPerformanceId) onSavePerformanceCustomization?.(customizingPerformanceId, value)
          setCustomizingPerformanceId(null)
        }}
        onToggleAddon={onToggleAddon}
        onChangeAddonQuantity={onChangeAddonQuantity}
      />
    </div>
  )
}
