import { AppImage } from './app-image'

const DEFAULT_RATING_ICON = '/images/home/bands/star.svg'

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
}

/** Reusable, semantic band summary used by the home band grid. */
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
}: BandCardProps) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-[10px] border border-[#dadada] bg-card-cream shadow-[0_4px_4px_rgba(36,83,97,0.25)] transition-shadow hover:shadow-[0_10px_20px_rgba(36,83,97,0.2)] ${className}`.trim()}
    >
      <AppImage
        alt={imageAlt}
        className="h-44 w-full object-cover sm:h-[167px]"
        height={imageHeight}
        src={imageSrc}
        width={imageWidth}
      />
      <div className="flex flex-1 flex-col gap-5 px-4 py-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-1">
            <AppImage
              alt=""
              aria-hidden="true"
              className="size-[19px]"
              src={ratingIconSrc}
            />
            <span className="font-latin text-base text-black">{rating}</span>
          </span>
          <h3 className="text-base font-medium text-brand">{name}</h3>
        </div>
        <p className="text-sm text-[#666] sm:text-base">{description}</p>
        <p className="mt-auto text-base font-medium text-price">{price}</p>
      </div>
    </article>
  )
}
