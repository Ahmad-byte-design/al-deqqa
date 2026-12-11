import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Clock3, Home, MapPin, ShieldCheck, Sun, Truck } from 'lucide-react'
import { Reveal } from '@/shared/components/motion'
import {
  OCCASION_DEFAULT_DATE_ID,
  OCCASION_DEFAULT_DAY_ID,
  OCCASION_DEFAULT_OUTDOOR_PLACE,
  OCCASION_DEFAULT_PLACE_TYPE,
  OCCASION_DEFAULT_TIME_ID,
  occasionDateOptions,
  occasionDayOptions,
  occasionOutdoorPlaces,
  occasionPlaceTypes,
  occasionTimeOptions,
} from '@/features/band-details/data/occasion-content'
import { useEventDesignStore } from '../store/event-design-store'

const TIME_TO_24H: Record<string, string> = {
  '4pm': '16:00',
  '5pm': '17:00',
  '7pm': '19:00',
  '8pm': '20:00',
}

const DATE_TO_ISO: Record<string, string> = {
  feb15: '2027-02-15',
  feb16: '2027-02-16',
  feb17: '2027-02-17',
}

export function EventOccasionStep() {
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'
  const draft = useEventDesignStore()
  const updateDraft = useEventDesignStore((state) => state.updateDraft)
  const [dayId, setDayId] = useState(OCCASION_DEFAULT_DAY_ID)

  const timeId =
    occasionTimeOptions.find((option) => TIME_TO_24H[option.id] === draft.startTime)?.id ??
    OCCASION_DEFAULT_TIME_ID
  const dateId =
    occasionDateOptions.find((option) => DATE_TO_ISO[option.id] === draft.eventDate)?.id ??
    OCCASION_DEFAULT_DATE_ID
  const placeType = draft.venueType
  const outdoorPlace = draft.outdoorPlace || OCCASION_DEFAULT_OUTDOOR_PLACE
  const address = draft.venueAddress
  const area = draft.venueArea

  useEffect(() => {
    const patch: Parameters<typeof updateDraft>[0] = {}

    if (!draft.startTime) patch.startTime = TIME_TO_24H[OCCASION_DEFAULT_TIME_ID]
    if (!draft.eventDate) patch.eventDate = DATE_TO_ISO[OCCASION_DEFAULT_DATE_ID]
    if (!draft.venueType) patch.venueType = OCCASION_DEFAULT_PLACE_TYPE
    if (!draft.venueAddress) {
      patch.venueAddress = t('bandDetails.occasion.defaults.address')
    }
    if (!draft.venueArea) patch.venueArea = t('bandDetails.occasion.defaults.area')
    if (!draft.outdoorPlace) {
      patch.outdoorPlace = OCCASION_DEFAULT_OUTDOOR_PLACE
    }

    if (Object.keys(patch).length) updateDraft(patch)
  }, [
    draft.eventDate,
    draft.outdoorPlace,
    draft.startTime,
    draft.venueAddress,
    draft.venueArea,
    draft.venueType,
    t,
    updateDraft,
  ])

  const formatPrice = (value: number) => `$${new Intl.NumberFormat(locale).format(value)}`

  return (
    <>
      <Reveal distance={24}>
        <section className="rounded-[22px] border border-[#EDF1F2] bg-white p-6 text-start shadow-[0_10px_35px_rgba(22,62,76,0.016)] sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <button
              type="button"
              className="text-[13px] text-[#399E9C] underline decoration-[#bfe3e2] underline-offset-4"
            >
              {t('bandDetails.occasion.usePrevious', {
                defaultValue: 'استخدام التوقيت السابق',
              })}
            </button>
            <div className="flex items-start gap-3 text-end">
              <div>
                <h3 className="text-[18px] font-medium text-[#284E5B]">
                  {t('bandDetails.occasion.schedule.title')}
                </h3>
                <p className="mt-1 text-[13px] text-[#96A5AB]">
                  {t('bandDetails.occasion.schedule.description', {
                    defaultValue: 'الوقت الحلو بيبدأ بموعد',
                  })}
                </p>
              </div>
              <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="block text-end">
              <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">
                {t('bandDetails.occasion.schedule.time')}
              </span>
              <div className="relative">
                <select
                  aria-label={t('bandDetails.occasion.schedule.time')}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 pe-10 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]"
                  onChange={(e) =>
                    updateDraft({
                      startTime: TIME_TO_24H[e.target.value] ?? '20:00',
                    })
                  }
                  value={timeId}
                >
                  {occasionTimeOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {t(option.labelKey)}
                    </option>
                  ))}
                </select>
                <Clock3
                  className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#8AA7B1]"
                  aria-hidden="true"
                />
              </div>
            </label>
            <label className="block text-end">
              <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">
                {t('bandDetails.occasion.schedule.day')}
              </span>
              <select
                aria-label={t('bandDetails.occasion.schedule.day')}
                className="h-11 w-full rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]"
                onChange={(e) => setDayId(e.target.value)}
                value={dayId}
              >
                {occasionDayOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {t(option.labelKey)}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-end">
              <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">
                {t('bandDetails.occasion.schedule.date')}
              </span>
              <div className="relative">
                <select
                  aria-label={t('bandDetails.occasion.schedule.date')}
                  className="h-11 w-full appearance-none rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 pe-10 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]"
                  onChange={(e) =>
                    updateDraft({
                      eventDate: DATE_TO_ISO[e.target.value] ?? '2027-02-15',
                    })
                  }
                  value={dateId}
                >
                  {occasionDateOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {t(option.labelKey)}
                    </option>
                  ))}
                </select>
                <CalendarDays
                  className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#8AA7B1]"
                  aria-hidden="true"
                />
              </div>
            </label>
          </div>

          <div className="mt-6 border-t border-[#EDF1F2] pt-6">
            <div className="flex items-start justify-end gap-3 text-end">
              <div>
                <h3 className="text-[18px] font-medium text-[#284E5B]">
                  {t('bandDetails.occasion.place.title')}
                </h3>
                <p className="mt-1 text-[13px] text-[#96A5AB]">
                  {t('bandDetails.occasion.place.description', {
                    defaultValue: 'وين رح نشارككم الفرحة؟',
                  })}
                </p>
              </div>
              <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_240px]">
              <label className="block text-end">
                <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">
                  {t('bandDetails.occasion.place.address')}
                </span>
                <input
                  aria-label={t('bandDetails.occasion.place.address')}
                  className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-4 text-[13px] text-[#3C5964] outline-none focus:border-[#2AB4AA]"
                  onChange={(e) =>
                    updateDraft({ venueAddress: e.target.value })
                  }
                  value={address}
                />
              </label>
              <label className="block text-end">
                <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">
                  {t('bandDetails.occasion.place.area')}
                </span>
                <input
                  aria-label={t('bandDetails.occasion.place.area')}
                  className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-4 text-[13px] text-[#3C5964] outline-none focus:border-[#2AB4AA]"
                  onChange={(e) => updateDraft({ venueArea: e.target.value })}
                  value={area}
                />
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-3 rounded-[10px] border border-[#DFEEE9] bg-[#EDF8F5] px-4 py-3 sm:flex-row-reverse sm:items-center sm:justify-between">
              <div className="flex items-center justify-end gap-2 text-end">
                <div>
                  <p className="text-[13px] font-medium text-[#48998E]">
                    {t('bandDetails.occasion.transportCost', {
                      defaultValue: 'تكلفة النقل',
                    })}
                  </p>
                  <p className="text-[11px] text-[#89A39C]">
                    {t('bandDetails.occasion.transportCostHint', {
                      defaultValue: 'تُحدد تكلفة النقل حسب المنطقة المختارة.',
                    })}
                  </p>
                </div>
                <Truck className="size-5 text-[#48998E]" aria-hidden="true" />
              </div>
              <p className="text-[18px] font-bold text-[#1C9186]">{formatPrice(10)}</p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal distance={24}>
        <section className="rounded-[22px] border border-[#EDF1F2] bg-white p-6 text-start shadow-[0_10px_35px_rgba(22,62,76,0.016)] sm:p-7">
          <div className="flex items-start justify-end gap-3 text-end">
            <div>
              <h3 className="text-[18px] font-medium text-[#284E5B]">
                {t('bandDetails.occasion.type.title')}
              </h3>
              <p className="mt-1 text-[13px] text-[#96A5AB]">
                {t('bandDetails.occasion.type.description')}
              </p>
            </div>
            <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
              <Home className="size-5" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {occasionPlaceTypes.map((type) => {
              const selected = placeType === type.id
              return (
                <label
                  key={type.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-[13px] border px-4 py-4 text-end transition-colors ${selected ? 'border-[#2AB4AA] bg-[#F0FAF8] shadow-[inset_0_0_0_1.5px_#2AB4AA]' : 'border-[#E0E8EB] bg-white hover:border-[#b9dedd]'}`}
                >
                  <span
                    className={`flex size-[17px] shrink-0 items-center justify-center rounded-full border ${selected ? 'border-[#1BAAA2] bg-[#1BAAA2]' : 'border-[#C8D4D9] bg-white'}`}
                  >
                    {selected ? <span className="size-[7px] rounded-full bg-white" /> : null}
                  </span>
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="text-[14px] font-bold text-[#244B59]">{t(type.titleKey)}</div>
                      <div className="mt-1 text-[11px] text-[#9AADB4]">{t(type.descriptionKey)}</div>
                    </div>
                    {type.id === 'outdoor' ? (
                      <Sun className={`size-6 ${selected ? 'text-[#1AA29A]' : 'text-[#8BA4AE]'}`} aria-hidden="true" />
                    ) : (
                      <Home className={`size-6 ${selected ? 'text-[#1AA29A]' : 'text-[#8BA4AE]'}`} aria-hidden="true" />
                    )}
                  </div>
                  <input
                    checked={selected}
                    className="sr-only"
                    name="placeType"
                    onChange={() =>
                      updateDraft({ venueType: type.id })
                    }
                    type="radio"
                    value={type.id}
                  />
                </label>
              )
            })}
          </div>

          {placeType === 'outdoor' ? (
            <div className="mt-8 space-y-6 border-t border-[#EDF1F2] pt-6">
              <div>
                <h4 className="text-end text-[14px] font-medium text-[#244B59]">
                  {t('bandDetails.occasion.outdoorDetails.title', {
                    defaultValue: 'تفاصيل المكان (خارجي)',
                  })}
                </h4>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {occasionOutdoorPlaces.map((place) => {
                    const selected = outdoorPlace === place.id
                    return (
                      <label
                        key={place.id}
                        className={`flex min-h-[46px] cursor-pointer items-center justify-end gap-3 rounded-[9px] border px-4 py-2 text-end ${selected ? 'border-[#79C9C2] bg-white shadow-[0_2px_7px_rgba(26,170,162,0.03)]' : 'border-[#E3E9EB] bg-white'}`}
                      >
                        <span className={`text-[14px] ${selected ? 'text-[#217C78]' : 'text-[#64808A]'}`}>
                          {t(place.labelKey)}
                        </span>
                        <span
                          className={`flex size-[15px] shrink-0 items-center justify-center rounded-full border ${selected ? 'border-[#21A99F]' : 'border-[#D0DADD]'}`}
                        >
                          {selected ? <span className="size-[7px] rounded-full bg-[#21A99F]" /> : null}
                        </span>
                        <input
                          checked={selected}
                          className="sr-only"
                          name="outdoorPlace"
                          onChange={() =>
                            updateDraft({ outdoorPlace: place.id })
                          }
                          type="radio"
                          value={place.id}
                        />
                      </label>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-[13px] border border-[#DBECE8] bg-[#FCFEFD] p-5">
                <div className="flex items-start justify-end gap-3 text-end">
                  <div>
                    <h4 className="text-[14px] font-bold text-[#244B59]">
                      {t('bandDetails.occasion.permits.title')}
                    </h4>
                    <p className="mt-2 text-[11px] leading-6 text-[#879A9F]">
                      {t('bandDetails.occasion.permits.description')}
                    </p>
                  </div>
                  <span className="flex size-[31px] shrink-0 items-center justify-center rounded-[9px] bg-[#EAF7F5] text-[#1AABA3]">
                    <ShieldCheck className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-4 space-y-0">
                  <label className="flex cursor-pointer items-center justify-end gap-3 py-2 text-end text-[13px] text-[#59717A]">
                    <span>{t('bandDetails.occasion.permits.hasPermit')}</span>
                    <input
                      checked={draft.permitChoice === 'hasPermit'}
                      className="size-4 accent-[#1AA7A1]"
                      name="permit"
                      onChange={() => updateDraft({ permitChoice: 'hasPermit' })}
                      type="radio"
                    />
                  </label>
                  <div className="border-t border-[#E6EFEC] pt-3">
                    <label className="flex cursor-pointer items-center justify-end gap-3 py-2 text-end text-[13px] text-[#59717A]">
                      <span>{t('bandDetails.occasion.permits.needHelp')}</span>
                      <input
                        checked={draft.permitChoice === 'needHelp'}
                        className="size-4 accent-[#1AA7A1]"
                        name="permit"
                        onChange={() =>
                          updateDraft({ permitChoice: 'needHelp' })
                        }
                        type="radio"
                      />
                    </label>
                    <p className="pe-7 text-end text-[11px] text-[#96A5AB]">
                      {t('bandDetails.occasion.permits.helpHint', {
                        defaultValue: 'فريق عالدقة بيتابع معك موضوع التصريح.',
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </Reveal>
    </>
  )
}
