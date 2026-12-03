import { useTranslation } from 'react-i18next'
import type { BandDetail, BandDetailReview } from '../types/band-details.types'

interface BandReviewsSectionProps {
  detail: BandDetail
}

function Stars({ size = 'sm' }: { size?: 'sm' | 'md' }) {
  const cls = size === 'md' ? 'size-[15px]' : 'size-[14px]'
  return (
    <div aria-hidden="true" className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg className={`${cls} fill-[#F5A623] text-[#F5A623]`} key={i} viewBox="0 0 16 16">
          <path
            d="M8 1.333 9.9 5.6l4.767.383-3.634 3.1 1.117 4.65L8 11.233l-4.15 2.5 1.117-4.65-3.634-3.1L6.1 5.6 8 1.333Z"
            stroke="currentColor"
            strokeLinejoin="round"
            strokeWidth="1.1"
          />
        </svg>
      ))}
    </div>
  )
}

const avatarTones: Record<BandDetailReview['avatarTone'], string> = {
  mint: 'bg-[#D8EFED] text-[#0D706D]',
  slate: 'bg-[#DBE6EB] text-[#426C7F]',
  sand: 'bg-[#F8E6C5] text-[#A96F12]',
}

export function BandReviewsSection({ detail }: BandReviewsSectionProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'

  return (
    <section aria-labelledby="band-reviews-title" className="mx-auto max-w-[1211px]">
      <div className="flex flex-col gap-6 sm:flex-row-reverse sm:items-end sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex flex-col items-start gap-1">
            <Stars size="md" />
            <p className="text-[8px] text-[#87949A]">
              {t('bandDetails.basedOn')}{' '}
              <span className="font-bold">
                {t('bandDetails.reviewCount', {
                  count: new Intl.NumberFormat(locale).format(detail.reviewCount),
                })}
              </span>
            </p>
          </div>
          <div aria-hidden="true" className="hidden h-11 w-px bg-[#CBD5D8] sm:block" />
          <p className="text-[48px] font-medium leading-none text-[#18343E]">
            {new Intl.NumberFormat(locale, {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            }).format(detail.rating)}
          </p>
        </div>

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

      <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {detail.reviews.map((review) => (
          <article
            className="flex min-h-[264px] flex-col rounded-[4px_30px_30px_30px] border border-[rgba(78,124,146,0.12)] bg-white/75 p-7 shadow-[0_15px_40px_rgba(42,70,78,0.05)]"
            key={review.id}
          >
            <Stars />
            <p className="mt-6 flex-1 text-[11px] leading-[23px] text-[#586D75]">
              “{t(review.quoteKey)}”
            </p>
            <div className="mt-6 flex items-center justify-start gap-2.5 border-t border-[#E6EBED] pt-5">
              <div className="text-start">
                <p className="text-[10px] font-bold text-[#18343E]">{t(review.authorNameKey)}</p>
                <p className="mt-1 text-[7px] text-[#96A1A5]">{t(review.dateKey)}</p>
              </div>
              <span
                className={`flex size-[38px] items-center justify-center rounded-full text-[9px] font-semibold ${avatarTones[review.avatarTone]}`}
              >
                {t(review.authorInitialsKey)}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
