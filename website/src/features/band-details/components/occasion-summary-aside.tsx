import { useTranslation } from 'react-i18next'
import { CalendarDays, Clock, MapPin, ReceiptText } from 'lucide-react'
import { AppImage } from '@/shared/components/app-image'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandDetail } from '../types/band-details.types'
import { getOccasionTotal, occasionPricing } from '../data/occasion-content'

interface OccasionSummaryAsideProps {
  address: string
  area: string
  dateLabel: string
  detail: BandDetail
  timeLabel: string
}

export function OccasionSummaryAside({
  address,
  area,
  dateLabel,
  detail,
  timeLabel,
}: OccasionSummaryAsideProps) {
  const { t, i18n } = useTranslation('common')
  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const formatPrice = (amount: number) =>
    `$${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(amount)}`

  const { deposit, remaining, total } = getOccasionTotal(detail.price)
  const priceLines = [
    {
      id: 'base',
      labelKey: 'bandDetails.occasion.summary.base',
      amount: detail.price,
    },
    {
      id: 'customization',
      labelKey: 'bandDetails.occasion.summary.customization',
      amount: occasionPricing.customization,
    },
    {
      id: 'services',
      labelKey: 'bandDetails.occasion.summary.services',
      amount: occasionPricing.additionalServices,
    },
    {
      id: 'transport',
      labelKey: 'bandDetails.occasion.summary.transport',
      amount: occasionPricing.transport,
    },
  ]

  return (
    <aside
      aria-labelledby="occasion-summary-title"
      className="relative isolate overflow-hidden rounded-[21px] bg-[#1F4C5B] p-5 shadow-[0_14px_28px_rgba(18,54,67,0.086)] sm:p-6"
    >
      <div
        aria-hidden="true"
        className="absolute -bottom-20 -left-20 size-[180px] rounded-full border-[23px] border-[rgba(165,232,215,0.024)]"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="text-end">
          <p className="text-[9px] leading-[14px] text-[#80B2B7]">
            {t('bandDetails.occasion.summary.eyebrow')}
          </p>
          <h2
            className="mt-1 text-[17px] font-bold leading-[26px] text-[#F2F7F9]"
            id="occasion-summary-title"
          >
            {t('bandDetails.occasion.summary.title')}
          </h2>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.047] text-[#F7B23B]">
          <ReceiptText aria-hidden="true" size={21} strokeWidth={1.5} />
        </span>
      </div>

      <div className="relative mt-5 flex items-center justify-between gap-3 rounded-[11px] border border-white/[0.06] bg-white/[0.035] p-3.5">
        <div className="min-w-0 text-end">
          <p className="truncate text-[11px] font-bold leading-4 text-white">
            {localizedBackendText(i18n.language, t(detail.nameKey), detail.name)}
          </p>
          <p className="mt-1 line-clamp-2 text-[8px] leading-3 text-[#90AFB9]">
            {localizedBackendText(
              i18n.language,
              t(detail.taglineKey ?? detail.descriptionKey),
              detail.description,
            )}
          </p>
        </div>
        <AppImage
          alt={t(detail.gallery.main.altKey)}
          className="size-[47px] shrink-0 rounded-[10px] object-cover"
          height={detail.gallery.main.height}
          src={detail.gallery.main.src}
          width={detail.gallery.main.width}
        />
      </div>

      <div className="relative mt-4 space-y-3 border-y border-white/[0.082] py-5 text-[#C5D7DC]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-end text-[10px] leading-[19px]">{dateLabel}</span>
          <CalendarDays aria-hidden="true" className="shrink-0 text-[#72B6B7]" size={16} strokeWidth={1.4} />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-end text-[10px] leading-[19px]">{timeLabel}</span>
          <Clock aria-hidden="true" className="shrink-0 text-[#72B6B7]" size={16} strokeWidth={1.4} />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-end text-[10px] leading-[19px]">
            {address}
            {area ? <span className="text-[#90AFB9]"> · {area}</span> : null}
          </span>
          <MapPin aria-hidden="true" className="shrink-0 text-[#72B6B7]" size={16} strokeWidth={1.4} />
        </div>
      </div>

      <div className="relative mt-5 space-y-3 text-[#B1C9D0]">
        {priceLines.map((line) => (
          <div className="flex items-center justify-between gap-3" key={line.id}>
            <span className="text-end text-[10px] leading-[15px]">{t(line.labelKey)}</span>
            <span className="text-[12px] font-semibold leading-[18px] text-[#D1E2E6]">
              {formatPrice(line.amount)}
            </span>
          </div>
        ))}
      </div>

      <div className="relative mt-4 flex items-center justify-between gap-3 border-t border-white/[0.082] py-5">
        <span className="text-[13px] font-bold leading-5 text-white">
          {t('bandDetails.occasion.summary.total')}
        </span>
        <span className="text-[30px] font-extrabold leading-[42px] text-[#FFB526]">
          {formatPrice(total)}
        </span>
      </div>

      <div className="relative rounded-[10px] border border-white/[0.047] bg-white/[0.03] p-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 text-end">
            <span className="text-[10px] font-bold leading-[15px] text-[#DDEBED]">
              {t('bandDetails.occasion.summary.deposit')}
            </span>
            <span className="text-[8px] font-bold leading-3 text-[#91B4BE]">
              {t('bandDetails.occasion.summary.depositRate')}
            </span>
          </div>
          <span className="text-[18px] font-bold leading-[27px] text-[#FFBD3C]">
            {formatPrice(deposit)}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="text-end text-[9px] leading-[14px] text-[#91B2BC]">
            {t('bandDetails.occasion.summary.remaining')}
          </span>
          <span className="text-[9px] leading-[14px] text-[#91B2BC]">
            {formatPrice(remaining)}
          </span>
        </div>
      </div>
    </aside>
  )
}
