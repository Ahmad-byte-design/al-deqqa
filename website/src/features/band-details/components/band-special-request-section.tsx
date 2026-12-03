import { useTranslation } from 'react-i18next'

interface BandSpecialRequestSectionProps {
  maxLength: number
  onChange: (value: string) => void
  value: string
}

export function BandSpecialRequestSection({
  maxLength,
  onChange,
  value,
}: BandSpecialRequestSectionProps) {
  const { t } = useTranslation('common')

  return (
    <section className="rounded-[24px] border border-[#FCFCFC] bg-[#FCFCFC] p-6 shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8 lg:p-[35px]">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-5">
        <div className="order-2 flex-1 lg:order-1">
          <label className="block">
            <span className="sr-only">{t('bandDetails.customize.dedicationTitle')}</span>
            <div className="relative">
              <textarea
                className="min-h-[150px] w-full resize-none rounded-[18px] border border-[#DCE5E6] bg-white/88 px-5 py-5 text-sm leading-6 text-[#153844] shadow-[inset_0_2px_6px_1px_rgba(32,65,75,0.024)] outline-none transition placeholder:text-[#9DAFB5] focus:border-[#1AA7A1] focus:ring-2 focus:ring-[#1AA7A1]/20"
                maxLength={maxLength}
                onChange={(e) => onChange(e.target.value)}
                placeholder={t('bandDetails.customize.dedicationPlaceholder')}
                value={value}
              />
              <span className="pointer-events-none absolute bottom-3 start-4 text-[8px] text-[#9AABB0]">
                {t('bandDetails.customize.charCount', { count: value.length, max: maxLength })}
              </span>
            </div>
          </label>
        </div>

        <div className="order-1 flex items-start gap-4 lg:order-2 lg:w-[242px] lg:flex-col lg:items-start lg:gap-0">
          <div className="relative shrink-0">
            <span className="flex size-[74px] items-center justify-center rounded-full bg-[#173F52] text-white shadow-[0_12px_24px_rgba(23,63,82,0.18)]">
              <svg aria-hidden="true" fill="none" height="28" viewBox="0 0 24 24" width="28">
                <path d="M12 3v10" stroke="currentColor" strokeLinecap="round" strokeWidth="2.1" />
                <path d="M7 10a5 5 0 0 0 10 0" stroke="currentColor" strokeLinecap="round" strokeWidth="2.1" />
                <path d="M5 21h14" stroke="currentColor" strokeLinecap="round" strokeWidth="2.1" />
              </svg>
            </span>
            <span
              aria-hidden="true"
              className="absolute -inset-[9px] rounded-full border border-dashed border-[#4E7C92]/35"
            />
          </div>

          <div className="text-start lg:mt-0">
            <p className="text-[10px] font-bold tracking-[0.3px] text-[#1AA7A1]">
              {t('bandDetails.customize.dedicationEyebrow')}
            </p>
            <h2 className="mt-2 text-[25px] font-normal leading-[1.5] tracking-[-0.02em] text-[#153844]">
              {t('bandDetails.customize.dedicationTitle')}
            </h2>
            <p className="mt-1 text-xs leading-[1.8] text-[#6D858E]">
              {t('bandDetails.customize.dedicationDescription')}
            </p>
            <p className="mt-4 max-w-[230px] text-xs leading-5 text-[#9B8A70]">
              {t('bandDetails.customize.dedicationHint')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}