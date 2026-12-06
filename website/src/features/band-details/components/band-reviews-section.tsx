import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { Button } from '@/shared/components/ui/button'
import type { BandDetail, BandDetailReview } from '../types/band-details.types'
import { useBandReviews } from '../hooks/use-band-reviews'
import { BandAddReviewModal } from './band-add-review-modal'
import { BandAllReviewsModal } from './band-all-reviews-modal'
import { ReviewStars } from './band-review-stars'

export interface DisplayReview {
  id: string
  rating: number
  quote: string
  authorName: string
  dateLabel: string
  initials: string
  tone: 'sand' | 'slate' | 'mint'
}

interface BandReviewsSectionProps {
  detail: BandDetail
}

const avatarTones: Record<DisplayReview['tone'], string> = {
  mint: 'bg-[#D8EFED] text-[#0D706D]',
  slate: 'bg-[#DBE6EB] text-[#426C7F]',
  sand: 'bg-[#F8E6C5] text-[#A96F12]',
}

const toneCycle: DisplayReview['tone'][] = ['mint', 'slate', 'sand']

function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]
  const second = parts[1]
  if (!first) return '؟'
  if (!second) return first.slice(0, 2)
  return `${first[0] ?? ''}${second[0] ?? ''}`
}

function formatReviewDate(value: string, locale: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(date)
}

function mapLocalReview(
  review: BandDetailReview,
  t: (key: string) => string,
): DisplayReview {
  return {
    id: review.id,
    rating: 5,
    quote: t(review.quoteKey),
    authorName: t(review.authorNameKey),
    dateLabel: t(review.dateKey),
    initials: t(review.authorInitialsKey),
    tone: review.avatarTone,
  }
}

export function BandReviewsSection({ detail }: BandReviewsSectionProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const [addReviewOpen, setAddReviewOpen] = useState(false)
  const [allReviewsOpen, setAllReviewsOpen] = useState(false)
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const bandId = detail.backendId ?? detail.id
  const { data } = useBandReviews(bandId)

  const apiReviews = data?.items ?? []
  const hasApiReviews = apiReviews.length > 0

  const displayReviews = useMemo<DisplayReview[]>(() => {
    if (hasApiReviews) {
      return apiReviews.map((review, index) => {
        const name = review.reviewer?.fullName?.trim() || t('bandDetails.reviews.anonymous')
        return {
          id: review.id,
          rating: review.rating,
          quote: review.comment?.trim() || '',
          authorName: name,
          dateLabel: formatReviewDate(review.createdAt, locale),
          initials: initialsFromName(name),
          tone: toneCycle[index % toneCycle.length] ?? 'mint',
        }
      })
    }

    return detail.reviews.map((review) => mapLocalReview(review, t))
  }, [apiReviews, detail.reviews, hasApiReviews, locale, t])

  const reviewCount = hasApiReviews ? (data?.total ?? apiReviews.length) : detail.reviewCount
  const averageRating = hasApiReviews
    ? apiReviews.reduce((sum, review) => sum + review.rating, 0) / apiReviews.length
    : detail.rating

  return (
    <section aria-labelledby="band-reviews-title" className="mx-auto max-w-[1211px]">
      <div className="flex items-center justify-between gap-6">
        <div className="flex flex-col gap-6 sm:flex-row-reverse sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-start gap-1">
              <ReviewStars size="md" />
              <p className="text-[8px] text-[#87949A]">
                {t('bandDetails.basedOn')}{' '}
                <span className="font-bold">
                  {t('bandDetails.reviewCount', {
                    count: new Intl.NumberFormat(locale).format(reviewCount),
                  })}
                </span>
              </p>
            </div>
            <p className="text-[48px] font-medium leading-none text-[#18343E]">
              {new Intl.NumberFormat(locale, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }).format(averageRating)}
            </p>
          </div>
          <div aria-hidden="true" className="hidden h-11 w-px bg-[#CBD5D8] sm:block" />

          <div className="text-start">
            <p className="text-[15px] font-medium text-[#1AA7A1]">
              {t('bandDetails.reviewsEyebrow')}
            </p>
            <h2
              className="mt-1 text-[clamp(1.75rem,3vw,2.25rem)] font-medium text-[#18343E]"
              id="band-reviews-title"
            >
              {t('bandDetails.reviewsTitle')}
            </h2>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button onClick={() => setAddReviewOpen(true)} variant="primaryCompact">
            <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
            {t('bandDetails.reviewActions.add')}
          </Button>
          <Button onClick={() => setAllReviewsOpen(true)} variant="secondaryCompact">
            {t('bandDetails.reviewActions.all')}
            <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18">
              <path d="M5 7h14M5 12h14M5 17h9" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            </svg>
          </Button>
        </div>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {displayReviews.map((review) => (
          <article
            className="flex min-h-[264px] flex-col rounded-[4px_30px_30px_30px] border border-[rgba(78,124,146,0.12)] bg-white/75 p-7 shadow-[0_15px_40px_rgba(42,70,78,0.05)]"
            key={review.id}
          >
            <ReviewStars />
            <p className="mt-6 flex-1 text-[17px] leading-[23px] text-[#586D75]">
              “{review.quote}”
            </p>
            <div className="mt-6 flex items-center justify-start gap-2.5 border-t border-[#E6EBED] pt-5">
              <div className="text-start">
                <p className="text-[14px] font-bold text-[#18343E]">{review.authorName}</p>
                <p className="mt-1 text-[11px] text-[#96A1A5]">{review.dateLabel}</p>
              </div>
              <span
                className={`flex size-[40px] items-center justify-center rounded-full text-[9px] font-semibold ${avatarTones[review.tone]}`}
              >
                {review.initials}
              </span>
            </div>
          </article>
        ))}
      </div>

      <BandAddReviewModal
        bandId={bandId}
        detail={detail}
        isAuthenticated={isAuthenticated}
        onClose={() => setAddReviewOpen(false)}
        open={addReviewOpen}
      />
      <BandAllReviewsModal
        bandName={localizedBandName(detail, i18n.language, t)}
        detail={detail}
        onClose={() => setAllReviewsOpen(false)}
        open={allReviewsOpen}
        reviews={displayReviews}
      />
    </section>
  )
}

function localizedBandName(
  detail: BandDetail,
  language: string,
  t: (key: string) => string,
): string {
  if (detail.name && detail.name.trim().length > 0) {
    // keep translation as design fallback when no backend name
  }
  // prefer backend name when present, otherwise translated key
  const translated = t(detail.nameKey)
  if (detail.name && detail.name.trim().length > 0) {
    // localizedBackendText is used elsewhere; here keep simple
    const isArabic = language?.toLowerCase().startsWith('ar')
    return isArabic ? translated : detail.name
  }
  return translated
}
