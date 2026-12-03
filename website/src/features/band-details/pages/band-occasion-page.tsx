import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getBandSuccessRoute } from '@/app/router/routes'
import { Reveal } from '@/shared/components/motion'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { getBandDetail } from '../data/band-details-content'
import {
  OCCASION_DEFAULT_DATE_ID,
  OCCASION_DEFAULT_DAY_ID,
  OCCASION_DEFAULT_OUTDOOR_PLACE,
  OCCASION_DEFAULT_PLACE_TYPE,
  OCCASION_DEFAULT_TIME_ID,
  getOccasionTotal,
  occasionDateOptions,
  occasionDayOptions,
  occasionOutdoorPlaces,
  occasionPlaceTypes,
  occasionTimeOptions,
  type OccasionOutdoorPlaceId,
  type OccasionPlaceType,
} from '../data/occasion-content'
import { BandConfirmDialog } from '../components/band-confirm-dialog'
import { BandStepper } from '../components/band-stepper'

export function BandOccasionPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const navigate = useNavigate()
  const { i18n, t } = useTranslation('common')
  const detail = getBandDetail(bandId)
  const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'
  const [timeId, setTimeId] = useState(OCCASION_DEFAULT_TIME_ID)
  const [dayId, setDayId] = useState(OCCASION_DEFAULT_DAY_ID)
  const [dateId, setDateId] = useState(OCCASION_DEFAULT_DATE_ID)
  const [placeType, setPlaceType] = useState<OccasionPlaceType>(OCCASION_DEFAULT_PLACE_TYPE)
  const [outdoorPlace, setOutdoorPlace] = useState<OccasionOutdoorPlaceId>(
    OCCASION_DEFAULT_OUTDOOR_PLACE,
  )
  const [address, setAddress] = useState(t('bandDetails.occasion.defaults.address'))
  const [area, setArea] = useState(t('bandDetails.occasion.defaults.area'))
  const [confirmOpen, setConfirmOpen] = useState(false)

  const totals = useMemo(() => getOccasionTotal(detail?.price ?? 0), [detail?.price])

  if (!detail) {
    return <NotFoundPage />
  }

  const formatPrice = (value: number) => `$${new Intl.NumberFormat(locale).format(value)}`

  return (
    <div className="min-h-full bg-[#F4F6F6]" dir="rtl">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8 xl:px-[105px]">
        <Reveal className="pt-10 sm:pt-14" distance={16}>
          <BandStepper currentStep="occasion" />
        </Reveal>

        <div className="mt-10 grid gap-6 xl:mt-12 xl:grid-cols-[minmax(0,1fr)_340px] xl:items-start">
          <Reveal className="xl:order-2" distance={20}>
            <aside className="rounded-[24px] border border-white/90 bg-white/72 p-6 text-start shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-7">
              <p className="text-[10px] font-bold tracking-[0.3px] text-[#1AA7A1]">
                {t('bandDetails.occasion.summary.eyebrow')}
              </p>
              <h2 className="mt-2 text-xl font-normal text-[#153844]">
                {t('bandDetails.occasion.summary.title')}
              </h2>
              <dl className="mt-6 space-y-3 text-sm text-[#4E6A75]">
                <div className="flex items-center justify-between gap-4">
                  <dd className="font-semibold text-[#153844]">{formatPrice(detail.price)}</dd>
                  <dt>{t('bandDetails.occasion.summary.base')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd>{formatPrice(50)}</dd>
                  <dt>{t('bandDetails.occasion.summary.customization')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd>{formatPrice(25)}</dd>
                  <dt>{t('bandDetails.occasion.summary.services')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd>{formatPrice(10)}</dd>
                  <dt>{t('bandDetails.occasion.summary.transport')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-[#E4ECEE] pt-4 text-[#153844]">
                  <dd className="font-bold text-[#1AA7A1]">{formatPrice(totals.total)}</dd>
                  <dt className="font-semibold">{t('bandDetails.occasion.summary.total')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd className="font-semibold text-[#153844]">{formatPrice(totals.deposit)}</dd>
                  <dt>{t('bandDetails.occasion.summary.deposit')}</dt>
                </div>
              </dl>
            </aside>
          </Reveal>

          <div className="space-y-6 xl:order-1">
            <Reveal distance={24}>
              <section className="rounded-[24px] border border-white/90 bg-white/72 p-6 text-start shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8">
                <p className="text-[10px] font-bold tracking-[0.3px] text-[#1AA7A1]">
                  {t('bandDetails.occasion.eyebrow')}
                </p>
                <h1 className="mt-2 text-[clamp(1.75rem,4vw,2.5rem)] font-normal tracking-[-0.02em] text-[#153844]">
                  {t('bandDetails.occasion.title')}
                </h1>
                <p className="mt-3 text-sm leading-7 text-[#6D858E]">
                  {t('bandDetails.occasion.description')}
                </p>
              </section>
            </Reveal>

            <Reveal distance={24}>
              <section className="rounded-[24px] border border-white/90 bg-white/72 p-6 text-start shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8">
                <h3 className="text-lg font-medium text-[#153844]">{t('bandDetails.occasion.schedule.title')}</h3>
                <p className="mt-1 text-sm text-[#6D858E]">{t('bandDetails.occasion.schedule.description')}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#52717F]">{t('bandDetails.occasion.schedule.time')}</span>
                    <select
                      aria-label={t('bandDetails.occasion.schedule.time')}
                      className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 text-sm text-[#153844] outline-none focus:border-[#1AA7A1]"
                      onChange={(e) => setTimeId(e.target.value)}
                      value={timeId}
                    >
                      {occasionTimeOptions.map((option) => (
                        <option key={option.id} value={option.id}>{t(option.labelKey)}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#52717F]">{t('bandDetails.occasion.schedule.day')}</span>
                    <select
                      aria-label={t('bandDetails.occasion.schedule.day')}
                      className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 text-sm text-[#153844] outline-none focus:border-[#1AA7A1]"
                      onChange={(e) => setDayId(e.target.value)}
                      value={dayId}
                    >
                      {occasionDayOptions.map((option) => (
                        <option key={option.id} value={option.id}>{t(option.labelKey)}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#52717F]">{t('bandDetails.occasion.schedule.date')}</span>
                    <select
                      aria-label={t('bandDetails.occasion.schedule.date')}
                      className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 text-sm text-[#153844] outline-none focus:border-[#1AA7A1]"
                      onChange={(e) => setDateId(e.target.value)}
                      value={dateId}
                    >
                      {occasionDateOptions.map((option) => (
                        <option key={option.id} value={option.id}>{t(option.labelKey)}</option>
                      ))}
                    </select>
                  </label>
                </div>
              </section>
            </Reveal>

            <Reveal distance={24}>
              <section className="rounded-[24px] border border-white/90 bg-white/72 p-6 text-start shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8">
                <h3 className="text-lg font-medium text-[#153844]">{t('bandDetails.occasion.place.title')}</h3>
                <p className="mt-1 text-sm text-[#6D858E]">{t('bandDetails.occasion.place.description')}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#52717F]">{t('bandDetails.occasion.place.address')}</span>
                    <input
                      aria-label={t('bandDetails.occasion.place.address')}
                      className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 text-sm text-[#153844] outline-none focus:border-[#1AA7A1]"
                      onChange={(e) => setAddress(e.target.value)}
                      value={address}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm text-[#52717F]">{t('bandDetails.occasion.place.area')}</span>
                    <input
                      aria-label={t('bandDetails.occasion.place.area')}
                      className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-3 text-sm text-[#153844] outline-none focus:border-[#1AA7A1]"
                      onChange={(e) => setArea(e.target.value)}
                      value={area}
                    />
                  </label>
                </div>
              </section>
            </Reveal>

            <Reveal distance={24}>
              <section className="rounded-[24px] border border-white/90 bg-white/72 p-6 text-start shadow-[0_14px_38px_rgba(45,70,79,0.06)] sm:p-8">
                <h3 className="text-lg font-medium text-[#153844]">{t('bandDetails.occasion.type.title')}</h3>
                <p className="mt-1 text-sm text-[#6D858E]">{t('bandDetails.occasion.type.description')}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {occasionPlaceTypes.map((type) => (
                    <label
                      className={[
                        'flex cursor-pointer items-start justify-start gap-3 rounded-[14px] border p-4 text-start',
                        placeType === type.id ? 'border-[#1AA7A1] bg-[#F2FBFA]' : 'border-[#DFE7E9] bg-white',
                      ].join(' ')}
                      key={type.id}
                    >
                      <div>
                        <div className="text-sm font-medium text-[#153844]">{t(type.titleKey)}</div>
                        <div className="mt-1 text-xs text-[#6D858E]">{t(type.descriptionKey)}</div>
                      </div>
                      <input
                        checked={placeType === type.id}
                        className="mt-1"
                        name="placeType"
                        onChange={() => setPlaceType(type.id)}
                        type="radio"
                        value={type.id}
                      />
                    </label>
                  ))}
                </div>

                {placeType === 'outdoor' ? (
                  <div className="mt-6 space-y-5 border-t border-[#E4ECEE] pt-6">
                    <div>
                      <h4 className="text-sm font-medium text-[#153844]">{t('bandDetails.occasion.outdoorDetails.title')}</h4>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {occasionOutdoorPlaces.map((place) => (
                          <label className="flex min-h-11 cursor-pointer items-center justify-start gap-2 text-sm text-[#4E6A75] lg:min-h-5" key={place.id}>
                            <span>{t(place.labelKey)}</span>
                            <input
                              checked={outdoorPlace === place.id}
                              name="outdoorPlace"
                              onChange={() => setOutdoorPlace(place.id)}
                              type="radio"
                              value={place.id}
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-[#153844]">{t('bandDetails.occasion.permits.title')}</h4>
                      <p className="mt-1 text-xs text-[#6D858E]">{t('bandDetails.occasion.permits.description')}</p>
                      <div className="mt-3 space-y-2 text-sm text-[#4E6A75]">
                        <label className="flex min-h-11 cursor-pointer items-center justify-start gap-2 lg:min-h-5">
                          <span>{t('bandDetails.occasion.permits.hasPermit')}</span>
                          <input name="permit" type="radio" />
                        </label>
                        <label className="flex min-h-11 cursor-pointer items-center justify-start gap-2 lg:min-h-5">
                          <span>{t('bandDetails.occasion.permits.needHelp')}</span>
                          <input name="permit" type="radio" />
                        </label>
                      </div>
                    </div>
                  </div>
                ) : null}
              </section>
            </Reveal>

            <Reveal distance={16}>
              <div className="flex justify-start">
                <button
                  className="inline-flex min-h-[59px] min-w-[190px] items-center justify-center gap-8 rounded-full bg-[#1AA7A1] px-8 text-[13px] font-bold text-white shadow-[0_12px_25px_rgba(26,167,161,0.24)] transition-colors hover:bg-[#17938e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA7A1]"
                  onClick={() => setConfirmOpen(true)}
                  type="button"
                >
                  <span className="flex size-[41px] items-center justify-center rounded-full bg-white/16">
                    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20">
                      <path d="M15 6 9 12l6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                    </svg>
                  </span>
                  {t('bandDetails.occasion.submit')}
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <BandConfirmDialog
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          navigate(getBandSuccessRoute(detail.id))
        }}
        open={confirmOpen}
      />
    </div>
  )
}