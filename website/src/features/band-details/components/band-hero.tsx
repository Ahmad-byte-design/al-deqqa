import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandDetail } from '../types/band-details.types'

interface BandHeroProps {
  detail: BandDetail
}

function StarIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-[#F5A623] text-[#F5A623]" viewBox="0 0 16 16">
      <path d="M8 1.333 9.9 5.6l4.767.383-3.634 3.1 1.117 4.65L8 11.233l-4.15 2.5 1.117-4.65-3.634-3.1L6.1 5.6 8 1.333Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.2" />
    </svg>
  )
}

export function BandHero({ detail }: BandHeroProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const [selection, setSelection] = useState<{
    bandId: string
    src: string
  } | null>(null)
  const galleryImages = [detail.gallery.main, ...detail.gallery.thumbnails]

  // The route component is reused when only `:bandId` changes. Tie the chosen
  // thumbnail to the band id so a new backend band starts on its main image.
  const activeImage =
    selection?.bandId === detail.id ? selection.src : detail.gallery.main.src

  return (
    <section
      aria-labelledby="band-details-title"
      className="overflow-hidden rounded-[32px] bg-white shadow-[0_24px_70px_rgba(31,65,76,0.11)] lg:rounded-[40px]"
    >
      <div className="grid gap-8 p-5 sm:p-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-10 lg:p-8 xl:p-[25px]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch lg:order-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-[26px] bg-[#18343E] sm:min-h-[420px] sm:flex-1 lg:min-h-[515px]">
            <AppImage
              alt={localizedBackendText(
                i18n.language,
                t(detail.gallery.main.altKey),
                detail.gallery.main.alt,
              )}
              className="absolute inset-0 size-full object-cover"
              height={detail.gallery.main.height}
              src={activeImage}
              width={detail.gallery.main.width}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[rgba(9,30,37,0.03)] from-[35%] to-[rgba(8,27,34,0.7)]"
            />
            <div className="absolute start-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[rgba(9,31,38,0.42)] px-3 py-2 text-[9px] text-white backdrop-blur-sm">
              <span aria-hidden="true" className="inline-block size-3 rounded-full border border-white/80" />
              {t('bandDetails.live')}
            </div>
            <button
              className="absolute bottom-7 start-7 flex items-center gap-4 text-start text-white"
              type="button"
            >
              <span className="flex size-[52px] items-center justify-center rounded-full border border-white/60 bg-white/20 backdrop-blur-sm">
                <svg aria-hidden="true" className="ms-0.5 size-6 fill-white" viewBox="0 0 24 24">
                  <path d="M9 7.5v9l7-4.5-7-4.5Z" />
                </svg>
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-xs font-bold">{t(detail.gallery.videoLabelKey)}</span>
                <span className="text-[8px] text-white/70">{t(detail.gallery.videoDurationKey)}</span>
              </span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:w-[120px] sm:grid-cols-1 sm:grid-rows-3">
            {galleryImages.slice(1, 4).map((image, index) => {
              const selected = image.src === activeImage
              return (
                <button
                  aria-label={t(image.altKey)}
                  aria-pressed={selected}
                  className={[
                    'relative overflow-hidden rounded-[8px] sm:rounded-[14px]',
                    index === 0 ? 'sm:rounded-se-[26px]' : '',
                    index === 2 ? 'sm:rounded-ee-[26px]' : '',
                    selected ? 'ring-2 ring-[#1AA7A1] ring-offset-2 ring-offset-[#18343E]' : '',
                  ].join(' ')}
                  key={image.src}
                  onClick={() => setSelection({ bandId: detail.id, src: image.src })}
                  type="button"
                >
                  <AppImage
                    alt=""
                    aria-hidden="true"
                    className="h-24 w-full object-cover sm:h-full sm:min-h-[112px]"
                    height={image.height}
                    src={image.src}
                    width={image.width}
                  />
                  {index === 2 ? (
                    <span aria-hidden="true" className="absolute inset-0 bg-[rgba(7,31,37,0.18)]" />
                  ) : null}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col items-start text-start lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9F8F6] px-3 py-2 text-[10px] font-semibold text-[#0C726F]">
            {localizedBackendText(
              i18n.language,
              t(detail.availabilityKey),
              detail.availability,
            )}
            <span aria-hidden="true" className="size-[7px] rounded-full bg-[#1AA7A1] shadow-[0_0_0_4px_rgba(26,167,161,0.12)]" />
          </span>

          <h1
            className="mt-7 text-[clamp(2rem,4vw,2.25rem)] font-medium leading-tight text-[#18343E]"
            id="band-details-title"
          >
            {localizedBackendText(i18n.language, t(detail.nameKey), detail.name)}
          </h1>

          <div className="mt-6 flex flex-wrap items-center justify-start gap-x-4 gap-y-2">
            <span className="text-xs text-[#89969B]">
              {t('bandDetails.ratingFrom', {
                count: new Intl.NumberFormat(locale).format(detail.reviewCount),
              })}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#18343E]">
                {new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(detail.rating)}
              </span>
              <div aria-hidden="true" className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-[415px] text-[15px] leading-[29px] text-[#60747C]">
            {localizedBackendText(
              i18n.language,
              t(detail.descriptionKey),
              detail.description,
            )}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-start gap-2 text-[#18343E]">
            <span className="text-[25px] font-medium leading-none">
              {new Intl.NumberFormat(locale).format(detail.price)} {t('bandDetails.currency')}
            </span>
            <span className="text-xs font-medium text-[#859399]">{t(detail.startingPriceLabelKey)}</span>
          </div>

          <div className="mt-7 flex max-w-[247px] items-start gap-2 rounded-lg bg-white px-2 py-2 text-start shadow-[0_4px_4px_rgba(0,0,0,0.25)]">
            <p className="text-xs leading-[17px] text-[#889499]">{t(detail.priceNoteKey)}</p>
            <svg aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#F5A623]" fill="none" viewBox="0 0 16 16">
              <path d="M8 1.333 1.333 13.333h13.334L8 1.333Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.2" />
              <path d="M8 6v2.667M8 10.667h.007" stroke="currentColor" strokeLinecap="round" strokeWidth="1.2" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
