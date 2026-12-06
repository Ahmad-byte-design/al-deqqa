import { useCallback, useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isApiError } from '@/shared/api'
import { AppImage } from '@/shared/components/app-image'
import { Button } from '@/shared/components/ui/button'
import { Modal } from '@/shared/components/ui/modal'
import { Textarea } from '@/shared/components/ui/textarea'
import { localizedBackendText } from '@/shared/lib/localized-text'
import { useCreateReviewMutation } from '../hooks/use-band-reviews'
import type { BandDetail } from '../types/band-details.types'
import { ReviewRatingInput, ReviewStarsCompact } from './band-review-stars'

const MAX_REVIEW_LENGTH = 500

interface BandAddReviewModalProps {
  bandId: string
  bookingId?: string
  detail: BandDetail
  isAuthenticated: boolean
  onClose: () => void
  open: boolean
}

function getStoredBookingId(bandId: string): string {
  if (typeof window === 'undefined') return ''
  return (
    window.sessionStorage.getItem(`lastBookingId:${bandId}`) ??
    window.sessionStorage.getItem('lastBookingId') ??
    ''
  )
}

export function BandAddReviewModal({
  bandId,
  bookingId,
  detail,
  isAuthenticated,
  onClose,
  open,
}: BandAddReviewModalProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const titleId = useId()
  const descriptionId = useId()
  const [rating, setRating] = useState(0)
  const [review, setReview] = useState('')
  const [bookingRef, setBookingRef] = useState(() => bookingId ?? getStoredBookingId(bandId))
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const createReview = useCreateReviewMutation(bandId)

  const handleClose = useCallback(() => {
    setRating(0)
    setReview('')
    setSubmitError(null)
    setSubmitted(false)
    setBookingRef(bookingId ?? getStoredBookingId(bandId))
    onClose()
  }, [bandId, bookingId, onClose])

  const bandName = localizedBackendText(i18n.language, t(detail.nameKey), detail.name)
  const mainImage = detail.gallery.main
  const mainImageAlt = localizedBackendText(i18n.language, t(mainImage.altKey), mainImage.alt)
  const reviewLength = new Intl.NumberFormat(locale).format(review.length)
  const maxLength = new Intl.NumberFormat(locale).format(MAX_REVIEW_LENGTH)
  const reviewCount = new Intl.NumberFormat(locale).format(detail.reviewCount)
  const canSubmit =
    isAuthenticated && rating > 0 && review.trim().length > 0 && bookingRef.trim().length > 0 && !createReview.isPending

  return (
    <Modal
      closeLabel={t('bandDetails.addReview.close')}
      contentClassName="grid overflow-hidden rounded-[30px] lg:grid-cols-[minmax(0,1fr)_minmax(0,501px)]"
      describedBy={descriptionId}
      labelledBy={titleId}
      onClose={handleClose}
      open={open}
      panelClassName="max-w-[1218px] rounded-[30px]"
    >
      <div className="bg-white px-6 py-10 sm:px-10 lg:px-[72px] lg:pb-[50px] lg:pt-[62px]">
        <header className="border-b border-transparent pb-7 lg:pb-[30px]">
          <h2
            className="text-[clamp(1.75rem,3.2vw,2.25rem)] font-extrabold leading-[1.5] text-[#123F49]"
            id={titleId}
          >
            {t('bandDetails.addReview.title')}
          </h2>
          <p className="mt-2 text-sm leading-[1.5] text-[#819499]" id={descriptionId}>
            {t('bandDetails.addReview.subtitle', { bandName })}
          </p>
        </header>

        <form
          className="mt-5"
          onSubmit={async (event) => {
            event.preventDefault()
            if (!canSubmit) return
            setSubmitError(null)
            try {
              await createReview.mutateAsync({
                bookingId: bookingRef.trim(),
                rating,
                comment: review.trim(),
              })
              setSubmitted(true)
              setRating(0)
              setReview('')
            } catch (error) {
              setSubmitError(isApiError(error) ? error.message : t('errors.generic'))
            }
          }}
        >
          {!isAuthenticated ? (
            <p className="mb-4 rounded-[10px] border border-[#F0D7A8] bg-[#FFF8E8] px-4 py-3 text-sm text-[#8A5A00]" role="status">
              {t('bandDetails.addReview.loginRequired')}
            </p>
          ) : null}

          <fieldset>
            <legend className="text-[15px] font-bold leading-[1.5] text-[#123F49]">
              {t('bandDetails.addReview.ratingLegend')}
            </legend>
            <div className="mt-2.5 flex justify-end">
              <ReviewRatingInput onChange={setRating} value={rating} />
            </div>
          </fieldset>

          <div className="mt-5">
            <label className="text-sm font-bold leading-[1.5] text-[#123F49]" htmlFor="band-review-booking-id">
              {t('bandDetails.addReview.bookingIdLabel')}
            </label>
            <input
              className="mt-2 h-[48px] w-full rounded-[11px] border border-[#DBE5E5] bg-white px-[18px] text-start text-sm text-[#244B59] outline-none transition placeholder:text-[#A1AFB1] focus:border-[#18AAA5] focus:ring-2 focus:ring-[#18AAA5]/15"
              id="band-review-booking-id"
              onChange={(event) => setBookingRef(event.target.value)}
              placeholder={t('bandDetails.addReview.bookingIdPlaceholder')}
              value={bookingRef}
            />
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-4">
              <label className="text-sm font-bold leading-[1.5] text-[#123F49]" htmlFor="band-review-message">
                {t('bandDetails.addReview.reviewLabel')}
              </label>
              <span className="text-[10px] leading-[1.5] text-[#A1AFB1]">
                {t('bandDetails.addReview.charCount', { count: reviewLength, max: maxLength })}
              </span>
            </div>
            <Textarea
              className="mt-2 min-h-[146px] w-full resize-none rounded-[11px] border border-[#DBE5E5] bg-white px-[18px] py-5 text-start text-sm leading-[1.8] text-[#244B59] outline-none transition placeholder:text-[#A1AFB1] focus:border-[#18AAA5] focus:ring-2 focus:ring-[#18AAA5]/15"
              id="band-review-message"
              maxLength={MAX_REVIEW_LENGTH}
              onChange={(event) => setReview(event.target.value)}
              placeholder={t('bandDetails.addReview.placeholder')}
              value={review}
            />
          </div>

          {submitError ? (
            <p className="mt-4 text-sm text-[#8E3448]" role="status">{submitError}</p>
          ) : null}
          {submitted ? (
            <p className="mt-4 text-sm text-[#1A8A6A]" role="status">{t('bandDetails.addReview.success')}</p>
          ) : null}

          <div className="mt-9 flex flex-col-reverse gap-3 border-t border-[#EDF1F1] pt-6 sm:flex-row sm:justify-end">
            <Button
              className="h-[51px] min-w-[112px] rounded-[9px] px-6 text-base"
              onClick={handleClose}
              type="button"
              variant="secondaryCompact"
            >
              {t('bandDetails.addReview.cancel')}
            </Button>
            <Button
              className="h-[51px] min-w-[185px] rounded-[9px] px-6 text-base"
              disabled={!canSubmit}
              type="submit"
              variant="primaryCompact"
            >
              {createReview.isPending ? t('common.loading') : t('bandDetails.addReview.submit')}
            </Button>
          </div>
        </form>
      </div>

      <aside className="relative isolate overflow-hidden bg-[#123F49] px-6 py-10 sm:px-10 lg:px-12 lg:pb-[120px] lg:pt-[52px]">
        <div className="relative z-10">
          <AppImage
            alt={mainImageAlt}
            className="h-[245px] w-full rounded-[17px] object-cover shadow-[0_16px_35px_rgba(2,26,31,0.22)]"
            src={mainImage.src}
          />

          <div className="mt-6">
            <p className="text-sm font-bold leading-[1.5] text-[#56D2CC]">
              {t('bandDetails.addReview.asideEyebrow')}
            </p>
            <h3 className="mt-2 text-[27px] leading-[1.5] text-white">{bandName}</h3>
            <p className="mt-1 max-w-[390px] text-sm leading-[1.9] text-[#A9BEC2]">
              {t('bandDetails.addReview.asideDescription')}
            </p>

            <div className="mt-4 flex items-end gap-4">
              <div className="flex flex-col items-start gap-1">
                <ReviewStarsCompact />
                <p className="text-[10px] leading-[1.5] text-[#8FA8AD]">
                  {t('bandDetails.addReview.basedOnCount', { count: reviewCount })}
                </p>
              </div>
              <p className="text-[35px] font-bold leading-[1.5] text-white">
                {new Intl.NumberFormat(locale, {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }).format(detail.rating)}
              </p>
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[125px] -start-[105px] size-[260px] rounded-full border-[44px] border-[rgba(35,187,180,0.1)]"
        />
      </aside>
    </Modal>
  )
}
