import clx from 'clsx'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const STAR_PATH =
  'M8 1.333 9.9 5.6l4.767.383-3.634 3.1 1.117 4.65L8 11.233l-4.15 2.5 1.117-4.65-3.634-3.1L6.1 5.6 8 1.333Z'

const displaySizes = {
  xs: 'size-[13px]',
  sm: 'size-[14px]',
  md: 'size-[15px]',
  lg: 'size-[18px]',
} as const

const inputSizes = {
  sm: 'size-[24px]',
  md: 'size-[34px]',
} as const

interface ReviewStarsProps {
  className?: string
  /** How many of the five stars are filled. */
  filled?: number
  size?: keyof typeof displaySizes
}

/** Read-only star row shared by the reviews section and its popups. */
export function ReviewStars({
  className,
  filled = 5,
  size = 'sm',
}: ReviewStarsProps) {
  return (
    <div
      aria-hidden="true"
      className={clx('flex items-center gap-0.5', className)}
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          className={clx(
            displaySizes[size],
            index < filled
              ? 'fill-[#F5A623] text-[#F5A623]'
              : 'fill-[#DCE4E5] text-[#DCE4E5]',
          )}
          key={index}
          viewBox="0 0 16 16"
        >
          <path
            d={STAR_PATH}
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.1"
          />
        </svg>
      ))}
    </div>
  )
}

interface ReviewRatingInputProps {
  onChange: (value: number) => void
  value: number
}

/** Interactive five-star picker for the add-review form. */
export function ReviewRatingInput({
  onChange,
  value,
}: ReviewRatingInputProps) {
  const { t } = useTranslation('common')
  const [hovered, setHovered] = useState(0)
  const active = hovered || value

  return (
    <div
      aria-label={t('bandDetails.addReview.ratingLegend')}
      className="flex items-center gap-2.5"
      role="group"
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          aria-label={t('bandDetails.addReview.ratingLabel', { count: star })}
          aria-pressed={value === star}
          className="flex size-[38px] items-center justify-center rounded-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18AAA5]"
          key={star}
          onBlur={() => setHovered(0)}
          onClick={() => onChange(star)}
          onFocus={() => setHovered(star)}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          type="button"
        >
          <svg
            className={clx(
              inputSizes.md,
              star <= active
                ? 'fill-[#F5AA26] text-[#F5AA26]'
                : 'fill-[#DCE4E5] text-[#DCE4E5]',
            )}
            viewBox="0 0 16 16"
          >
            <path
              d={STAR_PATH}
              stroke="currentColor"
              strokeLinejoin="round"
              strokeWidth="1.1"
            />
          </svg>
        </button>
      ))}
    </div>
  )
}

/** Small star row used next to the rating total in dark panels. */
export function ReviewStarsCompact({ filled = 5 }: { filled?: number }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-[3px]">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          className={clx(
            inputSizes.sm,
            index < filled
              ? 'fill-[#F5AA26] text-[#F5AA26]'
              : 'fill-[#DCE4E5] text-[#DCE4E5]',
          )}
          key={index}
          viewBox="0 0 16 16"
        >
          <path
            d={STAR_PATH}
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.1"
          />
        </svg>
      ))}
    </div>
  )
}
