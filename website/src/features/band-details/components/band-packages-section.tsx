import { useTranslation } from 'react-i18next'
import { apiNumber } from '@/shared/api'
import type { BandDetail } from '../types/band-details.types'

interface BandPackagesSectionProps {
  detail: BandDetail
}

/** Renders backend packages; local fallback details have none and hide this. */
export function BandPackagesSection({ detail }: BandPackagesSectionProps) {
  const { i18n, t } = useTranslation('common')
  const packages = detail.apiPackages ?? []

  if (packages.length === 0) {
    return null
  }

  const locale = i18n.language?.toLowerCase().startsWith('ar') ? 'ar-EG' : 'en-US'
  const activePackageId = packages.find((item) => item.isActive !== false)?.id

  return (
    <section aria-labelledby="band-packages-title" className="mx-auto max-w-[1231px]">
      <div className="flex flex-col items-start gap-3 text-start">
        <p className="text-[15px] font-medium text-[#1AA7A1]">
          {t('bandDetails.packages.eyebrow')}
        </p>
        <h2
          className="text-[clamp(1.75rem,3vw,2.25rem)] font-medium leading-tight text-[#18343E]"
          id="band-packages-title"
        >
          {t('bandDetails.packages.title')}{' '}
          <span className="text-[#1AA7A1]">
            {t('bandDetails.packages.titleEmphasis')}
          </span>
        </h2>
        <p className="max-w-[62ch] text-sm leading-7 text-[#60747C]">
          {t('bandDetails.packages.description')}
        </p>
      </div>

      <ul className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-2 xl:grid-cols-3">
        {packages.map((item) => {
          const price = apiNumber(item.price)
          const selected = item.id === activePackageId

          return (
            <li
              className={[
                'flex flex-col rounded-[22px] border bg-white/78 p-6 text-start shadow-[0_16px_38px_rgba(45,70,79,0.07)]',
                selected
                  ? 'border-[#1AA7A1]/45 ring-1 ring-[#1AA7A1]/25'
                  : 'border-white/95',
              ].join(' ')}
              key={item.id}
            >
              {selected ? (
                <span className="mb-3 inline-flex w-fit items-center rounded-full bg-[#E9F8F6] px-3 py-1 text-[10px] font-semibold text-[#0C726F]">
                  {t('bandDetails.packages.featured')}
                </span>
              ) : null}

              <h3 className="text-lg font-semibold leading-7 text-[#153844]">
                {item.name}
              </h3>

              {item.description ? (
                <p className="mt-2 text-sm leading-6 text-[#6D858E]">
                  {item.description}
                </p>
              ) : null}

              <dl className="mt-5 space-y-2 border-t border-[#E4E9E9] pt-4 text-xs text-[#60747C]">
                {typeof item.durationMinutes === 'number' ? (
                  <div className="flex items-center justify-between gap-4">
                    <dt>{t('bandDetails.packages.duration')}</dt>
                    <dd className="font-semibold text-[#153844]">
                      {t('bandDetails.packages.minutes', {
                        count: item.durationMinutes,
                      })}
                    </dd>
                  </div>
                ) : null}
                {typeof item.includedSongsCount === 'number' ? (
                  <div className="flex items-center justify-between gap-4">
                    <dt>{t('bandDetails.packages.songs')}</dt>
                    <dd className="font-semibold text-[#153844]">
                      {item.includedSongsCount}
                    </dd>
                  </div>
                ) : null}
              </dl>

              {price !== null ? (
                <p className="mt-auto flex items-baseline gap-1 pt-5 text-[#153844]">
                  <span className="text-2xl font-bold">
                    ${new Intl.NumberFormat(locale).format(price)}
                  </span>
                  <span className="text-[11px] text-[#859399]">
                    {t('bandDetails.packages.startingFrom')}
                  </span>
                </p>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
