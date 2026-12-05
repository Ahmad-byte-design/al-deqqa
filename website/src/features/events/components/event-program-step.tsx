import { Check, Music2, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { apiNumber, resolveApiMediaUrl } from '@/shared/api'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { EventDesignSection } from './event-design-section'

interface EventProgramStepProps {
  bands: ApiBand[]
  performances: ApiPerformance[]
  selectedBandId: string
  selectedPerformanceIds: string[]
  selectedSongIds: string[]
  selectedAddonIds: string[]
  addonQuantities: Record<string, number>
  onSelectBand: (band: ApiBand) => void
  onTogglePerformance: (id: string) => void
  onToggleSong: (id: string) => void
  onToggleAddon: (id: string) => void
  onChangeAddonQuantity: (id: string, quantity: number) => void
}

function ChoiceMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'flex size-5 shrink-0 items-center justify-center rounded-full border',
        selected
          ? 'border-event-heading bg-event-heading text-white'
          : 'border-[#B8C6C9] bg-white text-transparent',
      ].join(' ')}
    >
      <Check className="size-3" strokeWidth={2.5} />
    </span>
  )
}

export function EventProgramStep({
  bands,
  performances,
  selectedBandId,
  selectedPerformanceIds,
  selectedSongIds,
  selectedAddonIds,
  addonQuantities,
  onSelectBand,
  onTogglePerformance,
  onToggleSong,
  onToggleAddon,
  onChangeAddonQuantity,
}: EventProgramStepProps) {
  const { t } = useTranslation('common')
  const selectedBand = bands.find((band) => band.id === selectedBandId)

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
                    'flex min-h-[116px] w-full items-center gap-4 rounded-2xl border p-4 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading',
                    selected
                      ? 'border-event-heading bg-[#F0F7F6] shadow-[0_8px_20px_rgba(40,89,103,0.08)]'
                      : 'border-event-option-border bg-white hover:border-event-heading/35',
                  ].join(' ')}
                  key={band.id}
                  onClick={() => onSelectBand(band)}
                  type="button"
                >
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="size-[76px] shrink-0 rounded-xl bg-[#EEF3F2] object-cover"
                    height={76}
                    src={
                      image
                        ? resolveApiMediaUrl(image)
                        : '/images/events/hero/darbuka.png'
                    }
                    width={76}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-3">
                      <span className="line-clamp-1 text-base font-bold text-event-heading">
                        {band.name?.trim() || t('events.design.flow.program.bandFallback')}
                      </span>
                      <ChoiceMark selected={selected} />
                    </span>
                    {band.description?.trim() ? (
                      <span className="mt-1 block line-clamp-2 text-sm leading-5 text-[#657A80]">
                        {band.description}
                      </span>
                    ) : null}
                    {price !== null ? (
                      <span className="mt-2 block text-sm font-bold text-[#1C8C86]">
                        {t('events.design.flow.program.startingPrice', {
                          price: new Intl.NumberFormat().format(price),
                        })}
                      </span>
                    ) : null}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="rounded-xl bg-[#F4F7F6] px-4 py-5 text-sm leading-6 text-[#657A80]">
            {t('events.design.flow.program.noBands')}
          </p>
        )}
      </EventDesignSection>

      <EventDesignSection
        headingId="event-performance-heading"
        helper={t('events.design.flow.program.performanceHelper')}
        number={2}
        title={t('events.design.flow.program.performanceTitle')}
      >
        {performances.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {performances.map((performance) => {
              const selected = selectedPerformanceIds.includes(performance.id)
              const price = apiNumber(performance.estimatedPrice)

              return (
                <button
                  aria-pressed={selected}
                  className={[
                    'flex min-h-[76px] items-center justify-between gap-4 rounded-xl border px-4 py-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading',
                    selected
                      ? 'border-event-heading bg-[#F0F7F6]'
                      : 'border-event-option-border bg-white hover:border-event-heading/35',
                  ].join(' ')}
                  key={performance.id}
                  onClick={() => onTogglePerformance(performance.id)}
                  type="button"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F4F2] text-event-heading">
                      <Music2 aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block line-clamp-1 font-bold text-event-heading">
                        {performance.name}
                      </span>
                      {performance.style?.name ? (
                        <span className="mt-1 block line-clamp-1 text-xs text-[#657A80]">
                          {performance.style.name}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1">
                    <ChoiceMark selected={selected} />
                    {price !== null ? (
                      <span className="text-xs text-[#657A80]">
                        {t('events.design.flow.program.estimatedPrice', {
                          price: new Intl.NumberFormat().format(price),
                        })}
                      </span>
                    ) : null}
                  </span>
                </button>
              )
            })}
          </div>
        ) : (
          <p className="rounded-xl bg-[#F4F7F6] px-4 py-5 text-sm leading-6 text-[#657A80]">
            {t('events.design.flow.program.noPerformances')}
          </p>
        )}
      </EventDesignSection>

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
                        'flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading',
                        selected
                          ? 'border-event-heading bg-[#F0F7F6]'
                          : 'border-event-option-border bg-white hover:border-event-heading/35',
                      ].join(' ')}
                      key={song.id}
                      onClick={() => onToggleSong(song.id)}
                      type="button"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Music2 aria-hidden="true" className="size-4 shrink-0 text-event-heading" />
                        <span className="line-clamp-1 text-sm font-medium text-event-heading">
                          {song.title}
                        </span>
                      </span>
                      <ChoiceMark selected={selected} />
                    </button>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm leading-6 text-[#657A80]">
                {t('events.design.flow.program.noSongs')}
              </p>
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
                          'flex min-h-12 items-center justify-between gap-3 rounded-xl border px-4 py-3 transition-colors',
                          selected
                            ? 'border-event-heading bg-[#F0F7F6]'
                            : 'border-event-option-border bg-white',
                        ].join(' ')}
                        key={addon.id}
                      >
                        <button
                          aria-pressed={selected}
                          className="flex min-w-0 flex-1 items-center gap-3 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
                          onClick={() => onToggleAddon(addon.id)}
                          type="button"
                        >
                          <Users aria-hidden="true" className="size-4 shrink-0 text-event-heading" />
                          <span className="min-w-0">
                            <span className="block line-clamp-1 text-sm font-medium text-event-heading">
                              {addon.name}
                            </span>
                            {price !== null ? (
                              <span className="mt-1 block text-xs text-[#657A80]">
                                {t('events.design.flow.program.addonPrice', {
                                  price: new Intl.NumberFormat().format(price),
                                })}
                              </span>
                            ) : null}
                          </span>
                        </button>
                        {selected ? (
                          <label className="flex shrink-0 items-center gap-2 text-xs text-[#657A80]">
                            {t('events.design.flow.program.quantity')}
                            <input
                              aria-label={t('events.design.flow.program.quantityFor', {
                                name: addon.name,
                              })}
                              className="h-9 w-16 rounded-lg border border-[#CFE0DE] bg-white px-2 text-center text-sm text-event-heading outline-none focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                              min="1"
                              onChange={(event) =>
                                onChangeAddonQuantity(
                                  addon.id,
                                  Math.max(1, Number.parseInt(event.target.value, 10) || 1),
                                )
                              }
                              type="number"
                              value={addonQuantities[addon.id] ?? 1}
                            />
                          </label>
                        ) : (
                          <ChoiceMark selected={false} />
                        )}
                      </div>
                    )
                  })}
              </div>
            ) : (
              <p className="text-sm leading-6 text-[#657A80]">
                {t('events.design.flow.program.noAddons')}
              </p>
            )}
          </EventDesignSection>
        </>
      ) : null}
    </div>
  )
}
