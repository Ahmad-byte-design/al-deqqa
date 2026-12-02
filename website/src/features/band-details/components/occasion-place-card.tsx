import { useTranslation } from 'react-i18next'
import {
  Building2,
  FileCheck2,
  Flower2,
  MapPin,
  Route,
  Trees,
  type LucideIcon,
} from 'lucide-react'
import {
  occasionOutdoorPlaces,
  occasionPlaceTypes,
  type OccasionOutdoorPlaceId,
  type OccasionPlaceType,
} from '../data/occasion-content'
import { OccasionSectionHeading } from './occasion-section-heading'

interface OccasionPlaceCardProps {
  hasPermit: boolean
  needsPermitHelp: boolean
  onHasPermitChange: (value: boolean) => void
  onNeedsPermitHelpChange: (value: boolean) => void
  onOutdoorPlaceChange: (value: OccasionOutdoorPlaceId) => void
  onPlaceTypeChange: (value: OccasionPlaceType) => void
  outdoorPlace: OccasionOutdoorPlaceId
  placeType: OccasionPlaceType
}

const placeTypeIcons: Record<OccasionPlaceType, LucideIcon> = {
  outdoor: Trees,
  indoor: Building2,
}

const outdoorPlaceIcons: Record<OccasionOutdoorPlaceId, LucideIcon> = {
  publicGarden: Trees,
  street: Route,
  openSpace: MapPin,
  privateGarden: Flower2,
}

function RadioDot({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={[
        'flex size-[17px] shrink-0 items-center justify-center rounded-full border transition-colors',
        selected
          ? 'border-[#1BAAA2] bg-[#1BAAA2] text-white'
          : 'border-[#C8D4D9] bg-white text-transparent',
      ].join(' ')}
    >
      <svg fill="none" height="11" viewBox="0 0 12 12" width="11">
        <path
          d="M2.5 6.2 5 8.5l4.5-5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
        />
      </svg>
    </span>
  )
}

export function OccasionPlaceCard({
  hasPermit,
  needsPermitHelp,
  onHasPermitChange,
  onNeedsPermitHelpChange,
  onOutdoorPlaceChange,
  onPlaceTypeChange,
  outdoorPlace,
  placeType,
}: OccasionPlaceCardProps) {
  const { t } = useTranslation('common')

  return (
    <section
      aria-labelledby="occasion-place-type-title"
      className="rounded-[22px] bg-white p-5 shadow-[0_10px_35px_rgba(22,62,76,0.016)] sm:p-7"
    >
      <OccasionSectionHeading
        description={t('bandDetails.occasion.type.description')}
        icon={<Building2 aria-hidden="true" size={20} strokeWidth={1.7} />}
        title={t('bandDetails.occasion.type.title')}
        titleId="occasion-place-type-title"
      />

      <div
        aria-labelledby="occasion-place-type-title"
        className="mt-5 grid gap-3 sm:grid-cols-2"
        role="radiogroup"
      >
        {occasionPlaceTypes.map((option) => {
          const Icon = placeTypeIcons[option.id]
          const selected = placeType === option.id

          return (
            <label
              className={[
                'relative flex cursor-pointer items-center gap-3 rounded-[13px] border px-3.5 py-[18px] transition-colors focus-within:ring-2 focus-within:ring-[#2AB4AA] focus-within:ring-offset-2',
                selected
                  ? 'border-[#2AB4AA] bg-[#F0FAF8] shadow-[inset_0_0_0_1.5px_#2AB4AA]'
                  : 'border-[#E0E8EB] bg-white hover:border-[#B9D8D5]',
              ].join(' ')}
              key={option.id}
            >
              <input
                checked={selected}
                className="sr-only"
                name="occasion-place-type"
                onChange={() => onPlaceTypeChange(option.id)}
                type="radio"
                value={option.id}
              />
              <RadioDot selected={selected} />
              <span className="min-w-0 flex-1 text-end">
                <span className="block text-[14px] font-extrabold leading-[21px] text-[#244B59]">
                  {t(option.titleKey)}
                </span>
                <span className="mt-0.5 block text-[9px] leading-[13px] text-[#9AADB4]">
                  {t(option.descriptionKey)}
                </span>
              </span>
              <Icon
                aria-hidden="true"
                className={selected ? 'shrink-0 text-[#1AA29A]' : 'shrink-0 text-[#8BA4AE]'}
                size={27}
                strokeWidth={1.7}
              />
            </label>
          )
        })}
      </div>

      {placeType === 'outdoor' ? (
        <div className="mt-7">
          <h4 className="text-[11px] font-bold leading-[16px] text-[#244B59]">
            {t('bandDetails.occasion.outdoorDetails.title')}
          </h4>

          <div aria-label={t('bandDetails.occasion.outdoorDetails.title')} className="mt-4 grid gap-3 sm:grid-cols-2" role="radiogroup">
            {occasionOutdoorPlaces.map((option) => {
              const Icon = outdoorPlaceIcons[option.id]
              const selected = outdoorPlace === option.id

              return (
                <label
                  className={[
                    'flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[9px] border bg-white px-3 py-2 transition-colors focus-within:ring-2 focus-within:ring-[#2AB4AA] focus-within:ring-offset-2',
                    selected
                      ? 'border-[#79C9C2] text-[#217C78] shadow-[0_2px_7px_rgba(26,170,162,0.03)]'
                      : 'border-[#E3E9EB] text-[#64808A] hover:border-[#B9D8D5]',
                  ].join(' ')}
                  key={option.id}
                >
                  <input
                    checked={selected}
                    className="sr-only"
                    name="occasion-outdoor-place"
                    onChange={() => onOutdoorPlaceChange(option.id)}
                    type="radio"
                    value={option.id}
                  />
                  <RadioDot selected={selected} />
                  <span
                    className={[
                      'min-w-0 flex-1 text-end text-[10px] leading-[15px]',
                      selected ? 'font-bold' : 'font-normal',
                    ].join(' ')}
                  >
                    {t(option.labelKey)}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className={selected ? 'shrink-0 text-[#217C78]' : 'shrink-0 text-[#A2B3BA]'}
                    size={18}
                    strokeWidth={1.5}
                  />
                </label>
              )
            })}
          </div>

          <div className="mt-7 rounded-[13px] border border-[#DBECE8] bg-[#FCFEFD] p-4 sm:p-[22px]">
            <div className="flex items-center gap-2.5">
              <span className="flex size-[31px] shrink-0 items-center justify-center rounded-[9px] bg-[#EAF7F5] text-[#1AABA3]">
                <FileCheck2 aria-hidden="true" size={20} strokeWidth={1.6} />
              </span>
              <h4 className="text-[13px] font-extrabold leading-5 text-[#244B59]">
                {t('bandDetails.occasion.permits.title')}
              </h4>
            </div>

            <p className="mt-3 text-[10px] leading-5 text-[#879A9F]">
              {t('bandDetails.occasion.permits.description')}
            </p>

            <div className="mt-4 flex flex-col gap-3 border-t border-[#E6EFEC] pt-4">
              <label className="flex cursor-pointer items-center justify-end gap-2.5">
                <span className="text-end text-[11px] leading-[21px] text-[#59717A]">
                  {t('bandDetails.occasion.permits.hasPermit')}
                </span>
                <input
                  checked={hasPermit}
                  className="size-4 shrink-0 cursor-pointer rounded-[2.5px] accent-[#1AA7A1]"
                  onChange={(event) => onHasPermitChange(event.target.checked)}
                  type="checkbox"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-end gap-2.5">
                <span className="text-end text-[11px] leading-[21px] text-[#59717A]">
                  {t('bandDetails.occasion.permits.needHelp')}
                </span>
                <input
                  checked={needsPermitHelp}
                  className="size-4 shrink-0 cursor-pointer rounded-[2.5px] accent-[#1AA7A1]"
                  onChange={(event) => onNeedsPermitHelpChange(event.target.checked)}
                  type="checkbox"
                />
              </label>

              <p className="text-[9px] leading-[19px] text-[#94A2A7]">
                {t('bandDetails.occasion.permits.helpNote')}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
