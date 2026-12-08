import { useState } from 'react'
import { ArrowDown, ArrowUp, Check, GripVertical, Music2, Sparkles } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { apiNumber, resolveApiMediaUrl } from '@/shared/api'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { EventDesignSection } from './event-design-section'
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

function ChoiceMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'flex size-5 shrink-0 items-center justify-center rounded-full border',
        selected ? 'border-[#229A97] bg-[#229A97] text-white' : 'border-[#CFDBDD] bg-white text-transparent',
      ].join(' ')}
    >
      <Check className="size-3" strokeWidth={2.5} />
    </span>
  )
}

function formatPrice(value: number | null): string {
  if (value === null) return '—'
  return `$${new Intl.NumberFormat('en-US').format(value)}`
}

function getTimeLabel(startTime: string, index: number, performances: ApiPerformance[]) {
  if (!startTime || !/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) return null
  const [h, m] = startTime.split(':').map(Number)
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
  selectedSongIds,
  selectedAddonIds,
  addonQuantities,
  performanceCustomizations = {},
  onSelectBand,
  onTogglePerformance,
  onReorderPerformances,
  onToggleSong,
  onToggleAddon,
  onChangeAddonQuantity,
  onSavePerformanceCustomization,
}: EventProgramStepProps) {
  const { t } = useTranslation('common')
  const [customizingPerformanceId, setCustomizingPerformanceId] = useState<string | null>(null)
  const selectedBand = bands.find((band) => band.id === selectedBandId)
  const selectedPerformances = selectedPerformanceIds
    .map((id) => performances.find((p) => p.id === id))
    .filter((p): p is ApiPerformance => Boolean(p))

  const move = (id: string, dir: -1 | 1) => {
    const idx = selectedPerformanceIds.indexOf(id)
    const nextIdx = idx + dir
    if (idx < 0 || nextIdx < 0 || nextIdx >= selectedPerformanceIds.length) return
    const next = [...selectedPerformanceIds]
    const [item] = next.splice(idx, 1)
    next.splice(nextIdx, 0, item)
    onReorderPerformances?.(next)
  }

  return (
    <div className="flex flex-col gap-6">
      <EventDesignSection
        headingId="event-band-heading"
        helper={t('events.design.flow.program.bandHelper')}
        number={1}
        title={t('events.design.flow.program.bandTitle')}
      >
        {bands.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {bands.map((band) => {
              const selected = band.id === selectedBandId
              const image = band.media?.find((item) => item.mediaType !== 'video')?.mediaUrl
              const price = apiNumber(band.basePrice)
              return (
                <button
                  aria-pressed={selected}
                  className={[
                    'flex min-h-[112px] w-full items-center gap-4 rounded-[16px] border p-4 text-start transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]',
                    selected ? 'border-[#229A97] bg-[#F3FBFA] shadow-[0_8px_20px_rgba(34,154,151,0.08)]' : 'border-[#E3E9EB] bg-white hover:border-[#B9D9D7]',
                  ].join(' ')}
                  key={band.id}
                  onClick={() => onSelectBand(band)}
                  type="button"
                >
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="size-[76px] shrink-0 rounded-[14px] bg-[#EEF3F2] object-cover"
                    height={76}
                    src={image ? resolveApiMediaUrl(image) : '/images/events/hero/darbuka.png'}
                    width={76}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="line-clamp-1 text-base font-bold text-[#245563]">{band.name?.trim() || t('events.design.flow.program.bandFallback')}</span>
                      <ChoiceMark selected={selected} />
                    </span>
                    {band.description?.trim() ? <span className="mt-1 block line-clamp-2 text-sm leading-5 text-[#657A80]">{band.description}</span> : null}
                    {price !== null ? <span className="mt-2 block text-sm font-bold text-[#1C8C86]" dir="ltr">{formatPrice(price)}</span> : null}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="rounded-xl bg-[#F4F7F6] px-4 py-5 text-sm leading-6 text-[#657A80]">{t('events.design.flow.program.noBands')}</p>
        )}
      </EventDesignSection>

      <section aria-labelledby="event-program-builder-title" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="text-[22px] font-medium leading-[33px] text-[#245563]" id="event-program-builder-title">
              {t('events.design.flow.program.programTitle')}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-[8px] bg-[#DFF1ED] px-2 py-1 text-[14px] leading-[23px] text-[#285967]">
              <span>{selectedPerformances.length}</span>
              <span>{t('events.design.flow.program.segments')}</span>
            </span>
          </div>
        </div>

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

                  <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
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

        <div className="rounded-[24px] border border-[#E8E3DD] bg-white p-5 shadow-[0_5px_20px_rgba(40,89,103,0.016)]">
          <h3 className="text-right text-base font-medium text-[#245563]">{t('events.design.flow.program.addSegmentTitle')}</h3>
          {performances.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {performances.map((performance) => {
                const selected = selectedPerformanceIds.includes(performance.id)
                const price = apiNumber(performance.estimatedPrice)
                return (
                  <button
                    aria-pressed={selected}
                    className={[
                      'flex min-h-[72px] items-center justify-between gap-4 rounded-[14px] border px-4 py-3 text-start transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]',
                      selected ? 'border-[#229A97] bg-[#F3FBFA]' : 'border-[#E3E9EB] bg-white hover:border-[#B9D9D7]',
                    ].join(' ')}
                    key={performance.id}
                    onClick={() => onTogglePerformance(performance.id)}
                    type="button"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#E8F4F2] text-[#245563]">
                        <Music2 aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block line-clamp-1 font-bold text-[#245563]">{performance.name}</span>
                        {performance.style?.name ? <span className="mt-1 block line-clamp-1 text-xs text-[#657A80]">{performance.style.name}</span> : null}
                      </span>
                    </span>
                    <span className="flex shrink-0 flex-col items-end gap-1">
                      <ChoiceMark selected={selected} />
                      {price !== null ? <span className="text-xs text-[#657A80]" dir="ltr">{formatPrice(price)}</span> : null}
                    </span>
                  </button>
                )
              })}
            </div>
          ) : (
            <p className="mt-4 rounded-xl bg-[#F4F7F6] px-4 py-5 text-sm leading-6 text-[#657A80]">{t('events.design.flow.program.noPerformances')}</p>
          )}
        </div>
      </section>

      {selectedBand ? (
        <>
          <EventDesignSection
            headingId="event-songs-heading"
            helper={t('events.design.flow.program.songsHelper')}
            number={3}
            title={t('events.design.flow.program.songsTitle')}
          >
            {selectedBand.songs?.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {selectedBand.songs.map((song) => {
                  const selected = selectedSongIds.includes(song.id)
                  return (
                    <button
                      aria-pressed={selected}
                      className={[
                        'flex min-h-12 items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]',
                        selected ? 'border-[#229A97] bg-[#F3FBFA]' : 'border-[#E3E9EB] bg-white hover:border-[#B9D9D7]',
                      ].join(' ')}
                      key={song.id}
                      onClick={() => onToggleSong(song.id)}
                      type="button"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Music2 aria-hidden="true" className="size-4 shrink-0 text-[#245563]" />
                        <span className="line-clamp-1 text-sm font-medium text-[#245563]">{song.title}</span>
                      </span>
                      <ChoiceMark selected={selected} />
                    </button>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm leading-6 text-[#657A80]">{t('events.design.flow.program.noSongs')}</p>
            )}
          </EventDesignSection>

          <EventDesignSection
            headingId="event-addons-heading"
            helper={t('events.design.flow.program.addonsHelper')}
            number={4}
            title={t('events.design.flow.program.addonsTitle')}
          >
            {selectedBand.addons?.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {selectedBand.addons
                  .filter((addon) => addon.isActive !== false)
                  .map((addon) => {
                    const selected = selectedAddonIds.includes(addon.id)
                    const price = apiNumber(addon.price)
                    return (
                      <div
                        className={[
                          'flex min-h-12 items-center justify-between gap-3 rounded-[14px] border px-4 py-3 transition-colors',
                          selected ? 'border-[#229A97] bg-[#F3FBFA]' : 'border-[#E3E9EB] bg-white',
                        ].join(' ')}
                        key={addon.id}
                      >
                        <button
                          aria-pressed={selected}
                          className="flex min-w-0 flex-1 items-center gap-3 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#229A97]"
                          onClick={() => onToggleAddon(addon.id)}
                          type="button"
                        >
                          <ChoiceMark selected={selected} />
                          <span className="min-w-0">
                            <span className="block line-clamp-1 text-sm font-medium text-[#245563]">{addon.name}</span>
                            {price !== null ? <span className="mt-0.5 block text-xs text-[#657A80]" dir="ltr">{formatPrice(price)}</span> : null}
                          </span>
                        </button>
                        {selected ? (
                          <label className="flex shrink-0 items-center gap-2 text-xs text-[#657A80]">
                            <span>{t('events.design.flow.program.qty')}</span>
                            <input
                              className="h-9 w-16 rounded-lg border border-[#D7E3E2] bg-white px-2 text-center text-sm text-[#245563] outline-none focus:border-[#229A97]"
                              min={1}
                              onChange={(e) => onChangeAddonQuantity(addon.id, Math.max(1, Number.parseInt(e.target.value, 10) || 1))}
                              type="number"
                              value={addonQuantities[addon.id] ?? 1}
                            />
                          </label>
                        ) : null}
                      </div>
                    )
                  })}
              </div>
            ) : (
              <p className="text-sm leading-6 text-[#657A80]">{t('events.design.flow.program.noAddons')}</p>
            )}
          </EventDesignSection>
        </>
      ) : null}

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
