import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandCustomizeSong } from '../types/band-details.types'

interface BandSongSelectionSectionProps {
  customAudioName: string | null
  customAudioUrl: string | null
  onCustomAudioChange: (file: File | null) => void
  onPlayToggle: (id: string) => void
  onToggleSong: (id: string) => void
  playingSongId: string | null
  selectedSongIds: ReadonlySet<string>
  songs: readonly BandCustomizeSong[]
}

const WAVE_BARS = [7, 16, 10, 21, 14, 24, 10, 19, 12, 22, 15, 8, 19, 12, 23, 15, 24, 13, 20, 10, 22, 16, 24, 12]

function Waveform({ active }: { active: boolean }) {
  return (
    <div aria-hidden="true" className={`flex items-center gap-[3px] ${active ? 'opacity-70' : 'opacity-45'}`}>
      {WAVE_BARS.map((h, i) => (
        <span
          className={`w-[3px] rounded ${active ? 'bg-[#1AA7A1]' : 'bg-[#4E7C92]'}`}
          key={i}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  )
}

export function BandSongSelectionSection({
  customAudioName,
  customAudioUrl,
  onCustomAudioChange,
  onPlayToggle,
  onToggleSong,
  playingSongId,
  selectedSongIds,
  songs,
}: BandSongSelectionSectionProps) {
  const { i18n, t } = useTranslation('common')
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const selectedCount = selectedSongIds.size + (customAudioName ? 1 : 0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playingSongId === 'custom' && customAudioUrl) {
      void audio.play().catch(() => undefined)
    } else {
      audio.pause()
    }
  }, [customAudioUrl, playingSongId])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const handleEnded = () => onPlayToggle('custom')
    audio.addEventListener('ended', handleEnded)
    return () => audio.removeEventListener('ended', handleEnded)
  }, [onPlayToggle])

  return (
    <section className="rounded-[24px] border border-white/90 bg-white/72 p-6 shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8 lg:p-[34px]">
      <div className="flex flex-col gap-4 sm:flex-row-reverse sm:items-end sm:justify-between">
        <div className="inline-flex items-center gap-3 self-start rounded-[14px] bg-[#DFF4F1] px-3 py-2 text-[#0D7774]">
          <div className="text-start">
            <p className="text-[8px] leading-[1.4]">{t('bandDetails.customize.selectedSongs')}</p>
          </div>
          <strong className="text-[22px] font-bold leading-none">{selectedCount}</strong>
        </div>

        <div className="text-start">
          <p className="text-[10px] font-bold tracking-[0.3px] text-[#1AA7A1]">
            {t('bandDetails.customize.songsEyebrow')}
          </p>
          <h2 className="mt-2 text-[25px] font-normal leading-[1.5] tracking-[-0.02em] text-[#153844]">
            {t('bandDetails.customize.songsTitle')}
          </h2>
          <p className="mt-1 text-xs leading-[1.8] text-[#6D858E]">
            {t('bandDetails.customize.songsDescription')}
          </p>
        </div>
      </div>

      <div className="mt-7 border-t border-[#DFE7E8]">
        {songs.map((song, index) => {
          const selected = selectedSongIds.has(song.id)
          const playing = playingSongId === song.id
          return (
            <article
              className={[
                'relative flex flex-col gap-4 border-b border-[#E8EEEE] px-1 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-2',
                selected ? 'bg-[linear-gradient(90deg,rgba(26,167,161,0)_0%,rgba(26,167,161,0.08)_100%)]' : '',
              ].join(' ')}
              key={song.id}
            >
              {selected ? (
                <span aria-hidden="true" className="absolute inset-y-4 start-0 w-[3px] rounded-full bg-[#1AA7A1]" />
              ) : null}

              <div className="flex items-center justify-between gap-3 sm:order-5 sm:w-auto sm:justify-end">
                <button
                  aria-label={t('bandDetails.customize.selectSong')}
                  aria-pressed={selected}
                  className={[
                    'flex size-11 items-center justify-center rounded-[7px] border transition lg:size-[21px]',
                    selected
                      ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white shadow-[0_4px_10px_rgba(26,167,161,0.2)]'
                      : 'border-[#C5D2D5] bg-white text-transparent',
                  ].join(' ')}
                  onClick={() => onToggleSong(song.id)}
                  type="button"
                >
                  <svg aria-hidden="true" fill="none" height="12" viewBox="0 0 24 24" width="12">
                    <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" />
                  </svg>
                </button>
              </div>

              <div className="hidden w-12 text-start text-[10px] tracking-[0.05em] text-[#4E7C92] sm:order-1 sm:block">
                {song.durationLabel}
              </div>

              <div className="hidden sm:order-2 sm:block">
                <Waveform active={selected || playing} />
              </div>

              <div className="min-w-0 flex-1 text-start sm:order-3">
                <p className="text-sm font-normal leading-6 text-[#153844]">
                  {localizedBackendText(i18n.language, t(song.titleKey), song.title)}
                </p>
                <p className="mt-2 text-[8px] leading-3 text-[#95A4A9]">{t(song.sourceLabelKey)}</p>
                <p className="mt-2 text-[10px] tracking-[0.05em] text-[#4E7C92] sm:hidden">{song.durationLabel}</p>
              </div>

              <div className="hidden w-7 text-start text-[9px] tracking-[0.1em] text-[#A1B0B5] sm:order-4 sm:block">
                {String(index + 1).padStart(2, '0')}
              </div>

              <button
                aria-label={playing ? t('bandDetails.customize.pause') : t('bandDetails.customize.play')}
                aria-pressed={playing}
                className={[
                  'flex size-11 shrink-0 items-center justify-center rounded-full border transition sm:order-6 lg:size-[42px]',
                  playing || selected
                    ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white shadow-[0_6px_16px_rgba(26,167,161,0.22)]'
                    : 'border-[#D3DFE1] bg-white text-[#4E7C92]',
                ].join(' ')}
                onClick={() => onPlayToggle(song.id)}
                type="button"
              >
                {playing ? (
                  <svg aria-hidden="true" fill="currentColor" height="16" viewBox="0 0 24 24" width="16">
                    <rect height="12" rx="1.5" width="3" x="7" y="6" />
                    <rect height="12" rx="1.5" width="3" x="14" y="6" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" fill="currentColor" height="16" viewBox="0 0 24 24" width="16">
                    <path d="M8 6.5v11l9-5.5-9-5.5Z" />
                  </svg>
                )}
              </button>
            </article>
          )
        })}

        <div className="mt-4 rounded-[15px] border border-dashed border-[#C8D5D8] bg-[rgba(236,239,241,0.5)] p-4 sm:p-[15px]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 sm:order-3">
              <span className="flex size-[21px] items-center justify-center rounded-[7px] border border-[#C5D2D5] bg-white" />
              <button
                aria-label={playingSongId === 'custom' ? t('bandDetails.customize.pause') : t('bandDetails.customize.play')}
                className={[
                  'flex size-11 items-center justify-center rounded-[10px] transition lg:size-[34px]',
                  customAudioUrl ? 'bg-white text-[#1AA7A1]' : 'bg-white/70 text-[#9AAEB5]',
                ].join(' ')}
                disabled={!customAudioUrl}
                onClick={() => customAudioUrl && onPlayToggle('custom')}
                type="button"
              >
                {playingSongId === 'custom' ? (
                  <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 24 24" width="14">
                    <rect height="12" rx="1.5" width="3" x="7" y="6" />
                    <rect height="12" rx="1.5" width="3" x="14" y="6" />
                  </svg>
                ) : (
                  <svg aria-hidden="true" fill="currentColor" height="14" viewBox="0 0 24 24" width="14">
                    <path d="M8 6.5v11l9-5.5-9-5.5Z" />
                  </svg>
                )}
              </button>
            </div>

            <div className="min-w-0 flex-1 text-start sm:order-2">
              <p className="text-xs font-bold text-[#153844]">{t('bandDetails.customize.otherTitle')}</p>
              <p className="mt-1 text-[9px] leading-[1.6] text-[#6D858E]">
                {customAudioName ?? t('bandDetails.customize.otherDescription')}
              </p>
              {customAudioName ? (
                <button
                  className="mt-2 text-[9px] font-medium text-[#C45D4F] underline-offset-2 hover:underline"
                  onClick={() => onCustomAudioChange(null)}
                  type="button"
                >
                  {t('bandDetails.customize.removeAudio')}
                </button>
              ) : null}
            </div>

            <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-white px-4 py-2 text-sm font-medium text-[#1AA7A1] transition hover:bg-[#F3FBFA] sm:order-1">
              <span className="text-xl leading-none">+</span>
              <span className="text-[11px]">{t('bandDetails.customize.uploadAudio')}</span>
              <input
                accept="audio/*"
                className="sr-only"
                onChange={(e) => onCustomAudioChange(e.target.files?.[0] ?? null)}
                type="file"
              />
            </label>
          </div>
          {customAudioUrl ? <audio className="hidden" ref={audioRef} src={customAudioUrl} /> : null}
        </div>
      </div>
    </section>
  )
}