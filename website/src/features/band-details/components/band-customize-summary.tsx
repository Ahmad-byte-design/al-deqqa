import { useTranslation } from 'react-i18next'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandCustomizeAddon } from '../types/band-details.types'

interface BandCustomizeSummaryProps {
  addons: readonly BandCustomizeAddon[]
  addonsTotal: number
  selectedAddonIds: ReadonlySet<string>
  selectedSongsCount: number
}

export function BandCustomizeSummary({
  addons,
  addonsTotal,
  selectedAddonIds,
  selectedSongsCount,
}: BandCustomizeSummaryProps) {
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'
  const selectedAddons = addons.filter((addon) => selectedAddonIds.has(addon.id))

  return (
    <aside className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(150.81deg,#173F52_0%,#214F5D_100%)] p-6 text-white shadow-[0_20px_42px_rgba(22,56,69,0.18)] sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-25 -start-[90px] size-[180px] rounded-full border-[35px] border-white/[0.035]"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="min-w-0 text-start">
          <p className="text-[8px] font-bold tracking-[0.3px] text-[#8CC8C7]">
            {t('bandDetails.customize.summaryEyebrow')}
          </p>
          <h2 className="mt-1 text-lg font-normal tracking-[-0.03em] text-white sm:text-[18px]">
            {t('bandDetails.customize.summaryTitle')}
          </h2>
        </div>
        <span className="flex size-[46px] shrink-0 items-center justify-center rounded-[14px] bg-white/9">
          <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
            <path d="M4 7h16M4 12h16M4 17h10" stroke="#F5A623" strokeLinecap="round" strokeWidth="1.6" />
          </svg>
        </span>
      </div>

      <div className="relative mt-5 flex items-center justify-between rounded-[14px] border border-white/8 bg-white/6 px-4 py-4">
        <p className="text-[19px] font-bold text-[#7DD7D2]">
          {selectedSongsCount}
          <span className="ms-1 text-[8px] font-normal text-[#9EB7BF]">
            {t('bandDetails.customize.selectedSongs')}
          </span>
        </p>
        <p className="text-[10px] text-white">{t('bandDetails.customize.summarySongs')}</p>
      </div>

      <div className="relative mt-5 space-y-3">
        <p className="text-start text-[8px] text-[#91AAB2]">
          {t('bandDetails.customize.summaryAddons')}
        </p>
        {selectedAddons.length > 0 ? (
          selectedAddons.map((addon) => (
            <div className="flex items-center justify-between gap-3 text-[10px]" key={addon.id}>
              <span className="font-bold text-[#F6C164]">
                ${new Intl.NumberFormat(locale).format(addon.price)}
              </span>
              <span className="flex items-center gap-2 text-white">
                {localizedBackendText(i18n.language, t(addon.titleKey), addon.title)}
                <span className="size-[5px] rounded-full bg-[#1AA7A1] shadow-[0_0_0_3px_rgba(26,167,161,0.15)]" />
              </span>
            </div>
          ))
        ) : (
          <p className="text-start text-[10px] text-[#94B2B9]">—</p>
        )}
      </div>

      <div className="relative mt-6 flex items-end justify-between border-t border-white/12 pt-6">
        <p className="text-[27px] font-bold tracking-[-0.02em] text-[#F5A623]">
          ${new Intl.NumberFormat(locale).format(addonsTotal)}
        </p>
        <div className="text-start">
          <p className="text-[10px] text-white">{t('bandDetails.customize.summaryAddonsTotal')}</p>
          <p className="mt-1 text-[7px] font-light text-[#8DA8B1]">
            {t('bandDetails.customize.summaryBaseExcluded')}
          </p>
        </div>
      </div>

      <div className="relative mt-5 rounded-[10px] bg-black/9 px-3 py-3 text-start text-[7px] text-[#94B2B9]">
        {t('bandDetails.customize.summaryEditHint')}
      </div>
    </aside>
  )
}