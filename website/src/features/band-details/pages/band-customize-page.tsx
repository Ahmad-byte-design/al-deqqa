import { useMemo, useState } from 'react'
import { useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/shared/components/motion'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { getBandOccasionRoute } from '@/app/router/routes'
import { getBandDetail } from '../data/band-details-content'
import {
  CUSTOMIZE_DEDICATION_MAX_LENGTH,
  DEFAULT_CUSTOMIZE_ADDONS,
  DEFAULT_CUSTOMIZE_SONGS,
} from '../data/band-customize-content'
import { BandAddonsSection } from '../components/band-addons-section'
import { BandCustomizeHero } from '../components/band-customize-hero'
import { BandCustomizeSummary } from '../components/band-customize-summary'
import { BandNextCta } from '../components/band-next-cta'
import { BandSongSelectionSection } from '../components/band-song-selection-section'
import { BandSpecialRequestSection } from '../components/band-special-request-section'
import { BandStepper } from '../components/band-stepper'

export function BandCustomizePage() {
  const { bandId } = useParams<{ bandId: string }>()
  const { t } = useTranslation('common')
  const detail = getBandDetail(bandId)
  const [selectedSongIds, setSelectedSongIds] = useState<Set<string>>(
    () => new Set(['ya-sham', 'dabke-shamiya']),
  )
  const [playingSongId, setPlayingSongId] = useState<string | null>(null)
  const [customAudioName, setCustomAudioName] = useState<string | null>(null)
  const [customAudioUrl, setCustomAudioUrl] = useState<string | null>(null)
  const [dedication, setDedication] = useState('')
  const [selectedAddonIds, setSelectedAddonIds] = useState<Set<string>>(
    () => new Set(['stage-lighting']),
  )

  const addonsTotal = useMemo(
    () =>
      DEFAULT_CUSTOMIZE_ADDONS.filter((addon) => selectedAddonIds.has(addon.id)).reduce(
        (sum, addon) => sum + addon.price,
        0,
      ),
    [selectedAddonIds],
  )

  if (!detail) {
    return <NotFoundPage />
  }

  const toggleSong = (id: string) => {
    setSelectedSongIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleCustomAudio = (file: File | null) => {
    if (customAudioUrl) URL.revokeObjectURL(customAudioUrl)
    if (!file) {
      setCustomAudioName(null)
      setCustomAudioUrl(null)
      if (playingSongId === 'custom') setPlayingSongId(null)
      return
    }
    setCustomAudioName(file.name)
    setCustomAudioUrl(URL.createObjectURL(file))
  }

  return (
    <div className="min-h-full bg-[#F4F6F6]" dir="rtl">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 xl:px-[105px]">
        <Reveal className="pt-10 sm:pt-14" distance={16}>
          <BandStepper currentStep="details" />
        </Reveal>

        <Reveal className="mt-10 sm:mt-12" distance={24}>
          <BandCustomizeHero />
        </Reveal>

        <div className="mt-10 grid gap-6 xl:mt-14 xl:grid-cols-[324px_minmax(0,1fr)] xl:items-start xl:gap-8">
          <Reveal className="xl:sticky xl:top-6 xl:order-1" distance={20}>
            <BandCustomizeSummary
              addons={DEFAULT_CUSTOMIZE_ADDONS}
              addonsTotal={addonsTotal}
              selectedAddonIds={selectedAddonIds}
              selectedSongsCount={selectedSongIds.size + (customAudioName ? 1 : 0)}
            />
          </Reveal>

          <div className="space-y-6 xl:order-2 xl:space-y-8">
            <Reveal distance={24}>
              <BandSongSelectionSection
                customAudioName={customAudioName}
                customAudioUrl={customAudioUrl}
                onCustomAudioChange={handleCustomAudio}
                onPlayToggle={(id) =>
                  setPlayingSongId((current) => (current === id ? null : id))
                }
                onToggleSong={toggleSong}
                playingSongId={playingSongId}
                selectedSongIds={selectedSongIds}
                songs={DEFAULT_CUSTOMIZE_SONGS}
              />
            </Reveal>

            <Reveal distance={24}>
              <BandSpecialRequestSection
                maxLength={CUSTOMIZE_DEDICATION_MAX_LENGTH}
                onChange={setDedication}
                value={dedication}
              />
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-10 sm:mt-14" distance={24}>
          <BandAddonsSection
            addons={DEFAULT_CUSTOMIZE_ADDONS}
            onToggleAddon={toggleAddon}
            selectedAddonIds={selectedAddonIds}
          />
        </Reveal>

        <Reveal className="mt-10 sm:mt-14" distance={16}>
          <BandNextCta label={t('bandDetails.next')} to={getBandOccasionRoute(detail.id)} />
        </Reveal>
      </div>
    </div>
  )
}