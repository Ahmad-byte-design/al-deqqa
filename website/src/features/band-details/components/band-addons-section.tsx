import { useTranslation } from 'react-i18next'
import { localizedBackendText } from '@/shared/lib/localized-text'
import type { BandCustomizeAddon } from '../types/band-details.types'

interface BandAddonsSectionProps {
  addons: readonly BandCustomizeAddon[]
  onToggleAddon: (id: string) => void
  selectedAddonIds: ReadonlySet<string>
}

export function BandAddonsSection({
  addons,
  onToggleAddon,
  selectedAddonIds,
}: BandAddonsSectionProps) {
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row-reverse sm:items-end sm:justify-between">
        <span className="inline-flex w-fit items-center rounded-full border border-[#4E7C92]/20 px-4 py-2 text-sm text-[#4E7C92]">
          {t('bandDetails.customize.addonsEyebrow')}
        </span>
        <div className="text-start">
          <h2 className="text-[25px] font-normal leading-[1.5] tracking-[-0.02em] text-[#153844]">
            {t('bandDetails.customize.addonsTitle')}
          </h2>
          <p className="mt-2 text-xs leading-[1.8] text-[#6D858E]">
            {t('bandDetails.customize.addonsDescription')}
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 md:grid-cols-2 xl:gap-6">
        {addons.map((addon) => {
          const selected = selectedAddonIds.has(addon.id)
          return (
            <button
              aria-pressed={selected}
              className={[
                'group flex min-h-[223px] overflow-hidden rounded-[22px] border text-start transition',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1]',
                selected
                  ? 'border-[#1AA7A1]/20 bg-white/74 shadow-[0_15px_38px_rgba(26,167,161,0.14)]'
                  : 'border-white/95 bg-white/74 shadow-[0_18px_35px_rgba(45,70,79,0.11)] hover:shadow-[0_18px_35px_rgba(45,70,79,0.16)]',
              ].join(' ')}
              key={addon.id}
              onClick={() => onToggleAddon(addon.id)}
              type="button"
            >
              <div className="flex min-w-0 flex-1 flex-col justify-center px-6 py-6 text-start sm:px-7">
                <p className="text-[8px] text-[#1AA7A1]">
                  {localizedBackendText(i18n.language, t(addon.categoryKey), addon.category)}
                </p>
                <p className="mt-2 text-base font-medium leading-6 text-[#153844]">
                  {localizedBackendText(i18n.language, t(addon.titleKey), addon.title)}
                </p>
                <div className="mt-5 flex items-center justify-start gap-3 border-t border-[#E4E9E9] pt-4">
                  <span className="text-[8px] text-[#8B9BA0]">
                    {t('bandDetails.customize.addToService')}
                  </span>
                  <span className="text-[21px] font-bold leading-8 text-[#F5A623]">
                    ${new Intl.NumberFormat(locale).format(addon.price)}
                  </span>
                </div>
              </div>

              <div className="relative w-[42%] min-w-[140px] max-w-[215px] shrink-0">
                <img
                  alt={t(addon.imageAltKey)}
                  className="absolute inset-0 size-full object-cover"
                  loading="lazy"
                  src={addon.imageSrc}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(0deg,rgba(13,43,54,0.5)_0%,rgba(13,43,54,0)_65%)]"
                />
                <span
                  className={[
                    'absolute top-4 end-4 flex size-[29px] items-center justify-center rounded-full border',
                    selected
                      ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white'
                      : 'border-white/80 bg-white/90 text-[#4E7C92]',
                  ].join(' ')}
                >
                  {selected ? (
                    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
                      <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
                    </svg>
                  )}
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}