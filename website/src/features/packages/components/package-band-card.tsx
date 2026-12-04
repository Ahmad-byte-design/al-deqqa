import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getBandDetailsRoute } from '@/app/router/routes'
import { AppImage } from '@/shared/components/app-image'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { PackageBand } from '../types/packages.types'

const STAR_ICON = '/images/home/bands/star.svg'

interface PackageBandCardProps {
  band: PackageBand
}

/**
 * One Figma band package card.
 *
 * Hovering keeps the card dimensions fixed, fades the text details, and lets a
 * full-bleed copy of the image zoom in behind a details call-to-action.
 */
export function PackageBandCard({ band }: PackageBandCardProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const formattedRating = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(band.rating)
  const formattedPrice = new Intl.NumberFormat(locale).format(
    band.startingPrice,
  )

  return (
    <Link
      className="group block h-full rounded-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      to={getBandDetailsRoute(band.id)}
    >
      <article className="relative flex h-full flex-col overflow-hidden rounded-[16px] border border-card-border/80 bg-card-cream shadow-[0_18px_40px_-34px_rgba(21,91,101,0.55)] transition-shadow group-hover:shadow-[0_22px_44px_-30px_rgba(21,91,101,0.7)]">
        <span className="relative block aspect-373/167 overflow-hidden bg-surface">
          <AppImage
            alt={localizedBackendText(
              i18n.language,
              t(band.image.altKey),
              band.image.alt,
            )}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            height={band.image.height}
            src={band.image.src}
            width={band.image.width}
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-brand-deep/25 via-transparent to-transparent opacity-80"
          />
          <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-card-cream/90 px-2.5 py-1 shadow-sm backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0">
            <AppImage
              alt=""
              aria-hidden="true"
              className="size-[17px]"
              src={STAR_ICON}
            />
            <span className="font-latin text-sm font-bold leading-5 text-brand-deep">
              {formattedRating}
            </span>
          </span>
        </span>

        <span className="flex flex-1 flex-col gap-2 px-[15px] pb-4 pt-5 transition-opacity duration-300 group-hover:opacity-0">
          <span className="text-[20px] font-semibold leading-snug text-brand-deep">
            {localizedBackendText(i18n.language, t(band.nameKey), band.name)}
          </span>

          <span className="text-[16px] leading-relaxed text-muted-copy">
            {localizedBackendText(
              i18n.language,
              t(band.descriptionKey),
              band.description,
            )}
          </span>

          <span className="mt-auto border-t border-filter-border/70 pt-4 text-[18px] font-semibold text-price">
            {t('packages.fromPrice', { price: formattedPrice })}
          </span>
        </span>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100"
        >
          <AppImage
            alt=""
            aria-hidden="true"
            className="size-full scale-100 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            height={band.image.height}
            src={band.image.src}
            width={band.image.width}
          />
          <span className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-brand-deep/10 to-transparent" />
          <span className="absolute inset-x-5 bottom-6 flex translate-y-3 items-center justify-center rounded-full bg-card-cream/95 px-5 py-3 text-sm font-bold text-brand-deep shadow-[0_10px_28px_rgba(9,35,44,0.22)] transition-transform duration-500 ease-out group-hover:translate-y-0">
            {t('actions.showDetails')}
          </span>
        </span>
      </article>
    </Link>
  )
}
