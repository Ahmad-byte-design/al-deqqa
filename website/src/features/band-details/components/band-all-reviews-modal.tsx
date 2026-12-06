import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import { AppImage } from '@/shared/components/app-image'
import { Modal } from '@/shared/components/ui/modal'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandDetail } from '../types/band-details.types'
import type { DisplayReview } from './band-reviews-section'
import { ReviewStars } from './band-review-stars'

const avatarTones: Record<DisplayReview['tone'], string> = {
  mint: 'bg-[#D8EFED] text-[#0D706D]',
  slate: 'bg-[#DBE6EB] text-[#426C7F]',
  sand: 'bg-[#F8E6C5] text-[#A96F12]',
}

interface BandAllReviewsModalProps {
  bandName: string
  detail: BandDetail
  onClose: () => void
  open: boolean
  reviews: DisplayReview[]
}

export function BandAllReviewsModal({
  bandName,
  detail,
  onClose,
  open,
  reviews,
}: BandAllReviewsModalProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const titleId = useId()
  const resolvedBandName =
    bandName ||
    localizedBackendText(i18n.language, t(detail.nameKey), detail.name)
  const mainImage = detail.gallery.main
  const mainImageAlt = localizedBackendText(
    i18n.language,
    t(mainImage.altKey),
    mainImage.alt,
  )
  const reviewCount = new Intl.NumberFormat(locale).format(reviews.length || detail.reviewCount)
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + (review.rating || 0), 0) / reviews.length
      : detail.rating
  const rating = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(averageRating)

  return (
    <Modal
      closeLabel={t('bandDetails.allReviews.close')}
      contentClassName="relative overflow-hidden rounded-[30px] bg-[#F4F6F6] px-5 py-10 sm:px-8 lg:px-10 lg:py-12"
      labelledBy={titleId}
      onClose={onClose}
      open={open}
      panelClassName="max-w-[1230px] rounded-[30px]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 top-12 size-[230px] rounded-full border-[39px] border-[rgba(43,189,184,0.065)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 bottom-24 size-[230px] rounded-full border-[39px] border-[rgba(43,189,184,0.065)]"
      />

      <div className="relative z-10">
        <header>
          <h2
            className="flex flex-wrap items-center gap-2 text-[clamp(2rem,4vw,2.7rem)] font-extrabold leading-[1.2] text-[#123F49]"
            id={titleId}
          >
            <span>{t('bandDetails.allReviews.title')}</span>
            <span className="text-[#18AAA5]">
              {t('bandDetails.allReviews.titleEmphasis')}
            </span>
          </h2>
          <p className="mt-2 text-base leading-[1.5] text-[#819499]">
            {t('bandDetails.allReviews.subtitle', { bandName: resolvedBandName })}
          </p>
        </header>

        <section className="mt-8 rounded-[22px] border border-[rgba(225,234,234,0.8)] bg-white px-6 py-7 shadow-[0_10px_38px_rgba(22,61,68,0.055)] lg:px-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-5">
              <div className="text-start">
                <p className="text-[clamp(2.5rem,4vw,3.3rem)] font-extrabold leading-none text-[#123F49]">
                  {rating}
                </p>
                <ReviewStars className="mt-2" size="md" />
                <p className="mt-1 text-[11px] leading-[1.5] text-[#819499]">
                  {t('bandDetails.allReviews.outOfFive')}
                </p>
                <p className="mt-1 text-xs leading-[1.5] text-[#819499]">
                  {t('bandDetails.allReviews.basedOnCount', { count: reviewCount })}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div className="text-start">
                <p className="text-[13px] leading-[1.5] text-[#819499]">
                  {t('bandDetails.allReviews.reviewsFor')}
                </p>
                <p className="mt-1 text-[22px] leading-[1.5] text-[#123F49]">
                  {resolvedBandName}
                </p>
                <button
                  className="mt-2 inline-flex items-center gap-1 text-[13px] font-bold leading-[1.5] text-[#18AAA5] transition hover:text-[#128E89] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18AAA5]"
                  onClick={onClose}
                  type="button"
                >
                  <span aria-hidden="true">←</span>
                  {t('bandDetails.allReviews.backToBand')}
                </button>
              </div>
              <AppImage
                alt={mainImageAlt}
                className="h-[112px] w-full max-w-[142px] rounded-[15px] object-cover"
                src={mainImage.src}
              />
            </div>
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-4">
          {reviews.map((review) => (
            <article
              className="rounded-[19px] border border-[#E6EDED] bg-white px-5 py-6 shadow-[0_8px_25px_rgba(24,58,64,0.043)] sm:px-[30px] sm:py-[26px]"
              key={review.id}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <time className="text-[11px] leading-[1.5] text-[#9BA9AC]">
                  {review.dateLabel}
                </time>
                <ReviewStars size="xs" />
              </div>

              <p className="mt-5 text-sm leading-[1.9] text-[#587077]">
                “{review.quote}”
              </p>

              <div className="mt-5 flex items-center gap-3 border-t border-[#EDF1F1] pt-4">
                <div className="text-start">
                  <p className="text-[13px] font-bold leading-[1.5] text-[#123F49]">
                    {review.authorName}
                  </p>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="text-[10px] leading-[1.5] text-[#95A4A7]">
                      {t('bandDetails.allReviews.verified')}
                    </span>
                    <span className="flex size-[14px] items-center justify-center rounded-full bg-[#18AAA5]">
                      <svg aria-hidden="true" fill="none" height="9" viewBox="0 0 12 12" width="9">
                        <path
                          d="m2.5 6.2 2.2 2.1 4.8-4.6"
                          stroke="white"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.4"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
                <span
                  className={`flex size-10 items-center justify-center rounded-full text-xs font-bold ${avatarTones[review.tone]}`}
                >
                  {review.initials}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Modal>
  )
}
