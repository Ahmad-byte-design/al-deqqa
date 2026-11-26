import { useRef, useState, type TouchEvent } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { carouselButtonClass } from '@/shared/styles/classes'
import { galleryItems } from '../../data/home-content'

const SWIPE_THRESHOLD_PX = 50

/** Manual-only gallery: no autoplay, no focus trap, touch swipe is optional. */
export function WeddingMomentsCarousel() {
  const { t, i18n } = useTranslation('common')
  const [index, setIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)

  const isRtl = i18n.dir(i18n.language) === 'rtl'
  const format = (value: number) => new Intl.NumberFormat(i18n.language).format(value)

  const goTo = (nextIndex: number) => {
    const boundedIndex = Math.min(Math.max(nextIndex, 0), galleryItems.length - 1)
    setIndex(boundedIndex)

    const track = trackRef.current
    const card = track?.querySelectorAll<HTMLElement>('[data-gallery-card]')[boundedIndex]
    if (!track || !card) return

    const trackRect = track.getBoundingClientRect()
    const cardRect = card.getBoundingClientRect()
    const delta = isRtl
      ? cardRect.right - trackRect.right
      : cardRect.left - trackRect.left

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current
    touchStartX.current = null
    if (startX === null) return

    const delta = (event.changedTouches[0]?.clientX ?? startX) - startX
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return
    goTo(index + (delta < 0 ? 1 : -1))
  }

  return (
    <div
      className="min-w-0"
      role="region"
      aria-roledescription="carousel"
      aria-label={t('home.gallery.label')}
    >
      <div
        ref={trackRef}
        className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-px pb-2 pt-1 [scrollbar-width:thin] "
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
{/* <svg
  viewBox="0 0 800 300"
  className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2"
>
  <path
    d="M0 150 C100 -50 700 -50 800 150 C700 350 100 350 0 150 Z"
    fill="#165f7e"
  />
</svg> */}
        {galleryItems.map((item, itemIndex) => (
          <figure
            data-gallery-card
            className="m-0 min-w-0 shrink-0 snap-start basis-[calc((100%_-_4rem)/5)] overflow-hidden rounded-[0.25rem]  bg-bg max-lg:basis-[45%] max-[30rem]:basis-[82%]"
            key={item.id}
            aria-label={t('home.carousel.position', {
              current: format(itemIndex + 1),
              total: format(galleryItems.length),
            })}
          >
        
              <img
              className="aspect-[4/3] w-full bg-surface object-cover"
              src={item.src}
              alt={t(item.altKey)}
              width={item.width}
              height={item.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="px-3 py-2 text-center text-sm font-semibold">{t(item.captionKey)}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 hidden items-center justify-center gap-4 max-lg:flex">
        <button
          type="button"
          className={carouselButtonClass}
          aria-label={t('home.carousel.previous')}
          onClick={() => goTo(index - 1)}
        >
          {isRtl ? <ChevronRight aria-hidden="true" /> : <ChevronLeft aria-hidden="true" />}
        </button>
        <p className="min-w-6 text-center text-sm text-text-muted" aria-live="polite">
          {t('home.carousel.position', {
            current: format(index + 1),
            total: format(galleryItems.length),
          })}
        </p>
        <button
          type="button"
          className={carouselButtonClass}
          aria-label={t('home.carousel.next')}
          onClick={() => goTo(index + 1)}
        >
          {isRtl ? <ChevronLeft aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
