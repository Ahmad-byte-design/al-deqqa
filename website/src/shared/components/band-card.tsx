import { Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { addFavorite, removeFavorite } from '@/shared/api'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { useFavoritesStore, type FavoriteBand } from '@/features/favorites/store/favorites-store'
import { AppImage } from './app-image'

const DEFAULT_RATING_ICON = '/images/home/bands/star.svg'
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

function toEnglishDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)))
}

interface BandCardProps {
  imageSrc: string
  imageAlt: string
  name: string
  description: string
  rating: string
  price: string
  imageWidth?: number
  imageHeight?: number
  ratingIconSrc?: string
  className?: string
  /** Label shown on the image-only hover state. */
  detailsLabel?: string
  /** When provided, shows a favorite toggle button on the card. */
  bandId?: string
  /** Link used when saving this card to favorites. */
  favoriteHref?: string
}

/** Reusable band summary card used across band listing sections. */
export function BandCard({
  imageSrc,
  imageAlt,
  name,
  description,
  rating,
  price,
  imageWidth,
  imageHeight,
  ratingIconSrc = DEFAULT_RATING_ICON,
  className = '',
  detailsLabel,
  bandId,
  favoriteHref = '#',
}: BandCardProps) {
  const { t } = useTranslation('common')
  const toggleFavorite = useFavoritesStore((s) => s.toggle)
  const isFavorite = useFavoritesStore((s) => (bandId ? s.items.some((i) => i.id === bandId) : false))

  function handleFavoriteClick(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault()
    e.stopPropagation()
    if (!bandId) return
    const payload: FavoriteBand = {
      id: bandId,
      name,
      description,
      imageSrc,
      imageAlt,
      rating,
      price,
      href: favoriteHref,
    }
    const wasFavorite = isFavorite
    toggleFavorite(payload)

    const accessToken = useAuthStore.getState().accessToken
    if (accessToken && UUID_PATTERN.test(bandId)) {
      const request = wasFavorite ? removeFavorite(bandId) : addFavorite(bandId)
      void request.catch(() => {
        // Keep local state as the UI fallback; server will resync on next load.
      })
    }
  }
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-[#dadada] bg-card-cream shadow-[0_4px_8px_rgba(36,83,97,0.25)] transition-shadow hover:shadow-[0_10px_20px_rgba(36,83,97,0.2)] ${className}`.trim()}
    >
      {bandId ? (
        <button
          type="button"
          aria-label={isFavorite ? t('favorites.remove') : t('favorites.add')}
          aria-pressed={isFavorite}
          onClick={handleFavoriteClick}
          className="absolute left-3 top-3 z-20 inline-flex size-10 items-center justify-center rounded-full bg-white/60 text-[#D94A5A] shadow-[0_6px_16px_rgba(18,63,73,0.14)] ring-1 ring-black/5 transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#119B98]"
        >
          <Heart
            className="size-5"
            aria-hidden="true"
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
      >
        <AppImage
          alt=""
          aria-hidden="true"
          className="size-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          height={imageHeight}
          src={imageSrc}
          width={imageWidth}
        />
        <span className="absolute inset-0 bg-gradient-to-t from-[#0F2F3C]/70 via-[#0F2F3C]/10 to-transparent" />
        {detailsLabel ? (
          <span className="absolute inset-x-4 bottom-6 flex translate-y-3 items-center justify-center rounded-full bg-white/95 px-5 py-3 text-sm font-semibold text-brand-deep shadow-[0_10px_28px_rgba(9,35,44,0.22)] transition-transform duration-500 ease-out group-hover:translate-y-0">
            {detailsLabel}
          </span>
        ) : null}
      </div>

      <AppImage
        alt={imageAlt}
        className="h-[175px] w-full object-cover"
        height={imageHeight}
        src={imageSrc}
        width={imageWidth}
      />

      <div className="flex flex-1 flex-col gap-7 px-[15px] py-4 transition-opacity duration-300 ease-out group-hover:opacity-0">
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[20px] leading-6 font-medium tracking-[0.03em] text-brand">
              {name}
            </h3>

            <span className="flex shrink-0 items-center gap-1">
              <AppImage
                alt=""
                aria-hidden="true"
                className="size-[19px]"
                src={ratingIconSrc}
              />
              <span className="font-latin text-[20px] leading-5 text-black">
                {rating}
              </span>
            </span>
          </div>

          <p className="line-clamp-1 text-[18px] leading-[22px] tracking-[0.03em] text-[#666]">
            {description}
          </p>
        </div>

        <p className="mt-auto text-left text-[20px] leading-6 font-medium tracking-[0.03em] text-price" dir="rtl">
          {toEnglishDigits(price)}
        </p>
      </div>
    </article>
  )
}
