import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { CalendarDays, Clock3, Home, MapPin, Music2, ShieldCheck, Sun, Truck } from 'lucide-react'
import { ReservationPhoneModal } from '@/shared/components/reservation-phone-modal'
import { buildLoginUrl, getBandSuccessRoute } from '@/app/router/routes'
import { Reveal } from '@/shared/components/motion'
import { NotFoundPage } from '@/shared/components/feedback/not-found-page'
import { isApiError } from '@/shared/api'
import { localizedBackendText } from '@/shared/lib/localized-text'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { useEventTypes } from '@/shared/hooks/use-event-types'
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
import { BandDetailError, BandDetailLoading } from '../components/band-detail-status'
import { BandStepper } from '../components/band-stepper'
import { BandNextCta } from '../components/band-next-cta'
import { useBandCustomizeData } from '../hooks/use-band-customize-data'
import { useBandDetailResult } from '../hooks/use-band-detail'
import { useCreateBookingMutation } from '../hooks/use-create-booking-mutation'
import { useBookingDraftStore } from '../store/booking-draft-store'
import { addLocalReservation } from '@/features/reservations/data/local-reservations'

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

export function BandOccasionPage() {
  const { bandId } = useParams<{ bandId: string }>()
  const location = useLocation()
  const navigate = useNavigate()
  const { i18n, t } = useTranslation('common')
  const { detail, isError, isLoading, refetch } = useBandDetailResult(bandId)
  const { addons, songs } = useBandCustomizeData(detail)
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
  const [guestCount] = useState('100')
  const [phoneModalOpen, setPhoneModalOpen] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [createdBookingId, setCreatedBookingId] = useState<string | null>(null)

  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))
  const eventTypes = useEventTypes()
  const createBooking = useCreateBookingMutation()
  const draft = useBookingDraftStore()
  const setOccasionDraft = useBookingDraftStore((state) => state.setOccasion)
  const selectedDateIso = useBookingDraftStore((state) => state.selectedDateIso)
  const selectedSlotStartIso = useBookingDraftStore((state) => state.selectedSlotStartIso)

  const totals = useMemo(() => getOccasionTotal(detail?.price ?? 0), [detail?.price])
  const selectedDateLabel = selectedDateIso
    ? new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(
        new Date(`${selectedDateIso}T00:00:00`),
      )
    : t(occasionDateOptions.find((o) => o.id === dateId)?.labelKey ?? '')
  const selectedTimeLabel = selectedSlotStartIso
    ? new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(
        new Date(selectedSlotStartIso),
      )
    : t(occasionTimeOptions.find((o) => o.id === timeId)?.labelKey ?? '')

  if (isLoading) {
    return <BandDetailLoading />
  }

  if (isError) {
    return <BandDetailError onRetry={refetch} />
  }

  if (!detail) {
    return <NotFoundPage />
  }

  const formatPrice = (value: number) => `$${new Intl.NumberFormat(locale).format(value)}`

  const selectedEventType =
    eventTypes.find((type) => /wedding|عرس|زفاف/i.test(type.name)) ?? eventTypes[0]

  const venueAddress = [address.trim(), area.trim()].filter(Boolean).join(' - ')

  const handleConfirm = async () => {
    setSubmitError(null)
    setOccasionDraft({ address, area, dateId, dayId, outdoorPlace, placeType, timeId })

    if (!isAuthenticated) {
      navigate(buildLoginUrl(`${location.pathname}${location.search}`))
      return
    }

    if (!detail.backendId) {
      setSubmitError(
        t('bandDetails.occasion.demoBookingUnavailable', {
          defaultValue: 'لا يمكن إرسال هذا الحجز حالياً لأن الفرقة غير مرتبطة بالخادم.',
        }),
      )
      return
    }


    const selectedSongIds = songs
      .filter((song) => song.apiId && draft.selectedSongIds.includes(song.id))
      .map((song) => song.apiId as string)

    const selectedAddons = addons
      .filter((addon) => addon.apiId && draft.selectedAddonIds.includes(addon.id))
      .map((addon) => ({ addonId: addon.apiId as string, quantity: 1 }))

    const parsedGuests = Number.parseInt(guestCount, 10)
    const guestCountValue =
      Number.isFinite(parsedGuests) && parsedGuests > 0 ? parsedGuests : 1

    const slotTime = selectedSlotStartIso
      ? (() => {
          const d = new Date(selectedSlotStartIso)
          if (Number.isNaN(d.getTime())) return null
          const hh = String(d.getHours()).padStart(2, '0')
          const mm = String(d.getMinutes()).padStart(2, '0')
          return `${hh}:${mm}`
        })()
      : null

    const reservationPayload = {
      bandNameKey: detail.nameKey,
      bandName: localizedBackendText(i18n.language, t(detail.nameKey), detail.name),
      dateKey: 'reservations.dates.tueFeb17',
      date: selectedDateIso ?? DATE_TO_ISO[dateId] ?? '2027-02-15',
      payable: false,
      image: {
        altKey: detail.gallery.main.altKey,
        alt: localizedBackendText(i18n.language, t(detail.gallery.main.altKey), detail.gallery.main.alt),
        height: detail.gallery.main.height,
        src: detail.gallery.main.src,
        width: detail.gallery.main.width,
      },
      locationKey: 'reservations.locations.rifDimashq',
      location: venueAddress || address,
      price: detail.price ?? 0,
      status: 'processing' as const,
      timeKey: 'reservations.times.730pm',
      time: slotTime ?? TIME_TO_24H[timeId] ?? '20:00',
    }

    try {
      const booking = await createBooking.mutateAsync({
        bookingType: 'custom',
        bandId: detail.backendId,
        eventTypeId: selectedEventType?.id ?? 'mock-event-type',
        eventDate: selectedDateIso ?? DATE_TO_ISO[dateId] ?? '2027-02-15',
        startTime: slotTime ?? TIME_TO_24H[timeId] ?? '20:00',
        guestCount: guestCountValue,
        durationMinutes: 120,
        venueType: placeType,
        venueAddress: venueAddress || address,
        specialRequest: draft.dedication.trim() || undefined,
        extraSongRequest: draft.customAudioName || undefined,
        songIds: selectedSongIds.length > 0 ? selectedSongIds : undefined,
        addons: selectedAddons.length > 0 ? selectedAddons : undefined,
      })

      sessionStorage.setItem(`lastBookingId:${detail.id}`, booking.id)
      sessionStorage.setItem('lastBookingId', booking.id)
      addLocalReservation({
        ...reservationPayload,
        id: booking.id,
        reference: `#${booking.id.slice(-6).toUpperCase()}`,
      })
      setCreatedBookingId(booking.id)
      draft.reset()
      setPhoneModalOpen(true)
    } catch (error: unknown) {
      if (!isApiError(error) || error.status === undefined || error.status >= 500) {
        const mockBookingId = `mock-${Date.now()}`
        sessionStorage.setItem(`lastBookingId:${detail.id}`, mockBookingId)
        sessionStorage.setItem('lastBookingId', mockBookingId)
        addLocalReservation({
          ...reservationPayload,
          id: mockBookingId,
          reference: `#${mockBookingId.slice(-6).toUpperCase()}`,
        })
        setCreatedBookingId(mockBookingId)
        draft.reset()
        setPhoneModalOpen(true)
        return
      }
      setSubmitError(error.message)
    }
  }

  return (
    <div className="min-h-full" dir="ltr">
      <div className="mx-auto w-full max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8 xl:px-[105px]">
        <Reveal className="pt-10 sm:pt-14" distance={16}>
          <BandStepper currentStep="occasion" />
        </Reveal>

        <div className="mt-10 grid gap-6 xl:mt-14 xl:grid-cols-[356px_minmax(0,1fr)] xl:items-start">
          <Reveal className="xl:order-1" distance={20}>
            <aside className="overflow-hidden rounded-[21px] bg-[#1F4C5B] p-6 text-white shadow-[0_14px_28px_rgba(18,54,67,0.09)] sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex size-10 items-center justify-center rounded-[12px] bg-white/[0.05] text-[#F7B23B]">
                  <Music2 className="size-5" aria-hidden="true" />
                </div>
                <div className="text-end">
                  <p className="text-[11px] text-[#80B2B7]">{t('bandDetails.occasion.summary.eyebrow')}</p>
                  <h2 className="mt-1 text-[20px] font-bold text-[#F2F7F9]">{t('bandDetails.occasion.summary.title')}</h2>
                </div>
              </div>

              <div className="mt-5 rounded-[11px] border border-white/[0.06] bg-white/[0.035] p-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="size-[47px] shrink-0 overflow-hidden rounded-[10px] bg-white/10">
                    <img
                      src={detail.gallery.main.src}
                      alt={localizedBackendText(i18n.language, t(detail.gallery.main.altKey), detail.gallery.main.alt)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 text-end">
                    <p className="truncate text-[15px] font-medium text-white">
                      {localizedBackendText(i18n.language, t(detail.nameKey), detail.name)}
                    </p>
                    <p className="mt-1 text-[10px] text-[#90AFB9]">{t('bandDetails.occasion.summary.bandSubtitle', { defaultValue: 'العرض الأساسي والرقص الشامي' })}</p>
                  </div>
                </div>
              </div>

              <dl className="mt-5 space-y-3 border-b border-white/10 pb-5 text-[13px] text-[#C5D7DC]">
                <div className="flex items-center justify-between gap-4">
                  <dd className="flex items-center gap-2"><CalendarDays className="size-4 text-[#72B6B7]" aria-hidden="true" /><span>{selectedDateLabel}</span></dd>
                  <dt className="sr-only">{t('bandDetails.occasion.schedule.date')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd className="flex items-center gap-2"><Clock3 className="size-4 text-[#72B6B7]" aria-hidden="true" /><span>{selectedTimeLabel}</span></dd>
                  <dt className="sr-only">{t('bandDetails.occasion.schedule.time')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dd className="flex items-center gap-2 text-end"><MapPin className="size-4 shrink-0 text-[#72B6B7]" aria-hidden="true" /><span className="line-clamp-1">{address} · {area}</span></dd>
                  <dt className="sr-only">{t('bandDetails.occasion.place.address')}</dt>
                </div>
              </dl>

              <dl className="mt-5 space-y-3 text-[13px]">
                <div className="flex items-center justify-between gap-4 text-[#D1E2E6]">
                  <dd>{formatPrice(detail.price)}</dd>
                  <dt className="text-[#B1C9D0]">{t('bandDetails.occasion.summary.base')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4 text-[#D1E2E6]">
                  <dd>{formatPrice(50)}</dd>
                  <dt className="text-[#B1C9D0]">{t('bandDetails.occasion.summary.customization')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4 text-[#D1E2E6]">
                  <dd>{formatPrice(25)}</dd>
                  <dt className="text-[#B1C9D0]">{t('bandDetails.occasion.summary.services')}</dt>
                </div>
                <div className="flex items-center justify-between gap-4 text-[#D1E2E6]">
                  <dd>{formatPrice(10)}</dd>
                  <dt className="text-[#B1C9D0]">{t('bandDetails.occasion.summary.transport')}</dt>
                </div>
              </dl>

              <div className="mt-5 border-t border-white/10 pt-5">
                <div className="flex items-end justify-between gap-4">
                  <p className="text-[34px] font-medium leading-none text-[#FFB526]">{formatPrice(totals.total)}</p>
                  <p className="text-[16px] text-white">{t('bandDetails.occasion.summary.total')}</p>
                </div>
              </div>

              <div className="mt-5 rounded-[10px] border border-white/[0.047] bg-white/[0.03] p-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[20px] font-bold text-[#FFBD3C]">{formatPrice(totals.deposit)}</p>
                  <p className="text-[13px] text-[#DDEBED]">{t('bandDetails.occasion.summary.deposit')} <span className="text-[10px] text-[#91B4BE]">(20%)</span></p>
                </div>
                <div className="mt-2 flex items-center justify-between gap-4 text-[11px] text-[#91B2BC]">
                  <span>{formatPrice(Math.max(totals.total - totals.deposit, 0))}</span>
                  <span>{t('bandDetails.occasion.summary.remaining', { defaultValue: 'المبلغ المتبقي' })}</span>
                </div>
              </div>
            </aside>
          </Reveal>

          <div className="space-y-6 xl:order-2">
            <Reveal distance={24}>
              <div className="flex items-start justify-end gap-4 text-end">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3px] text-[#1AA7A1]">{t('bandDetails.occasion.eyebrow')}</p>
                  <h1 className="mt-2 text-[clamp(2rem,4vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em] text-[#244B59]">
                    {t('bandDetails.occasion.title')}
                  </h1>
                  <p className="mt-2 text-[14px] leading-7 text-[#8B9DA5]">{t('bandDetails.occasion.description')}</p>
                </div>
                <span className="mt-1 flex size-[65px] shrink-0 items-center justify-center rounded-[20px] bg-[#E6F3F1] text-[#24AAA3]">
                  <CalendarDays className="size-[30px]" aria-hidden="true" />
                </span>
              </div>
            </Reveal>

            <Reveal distance={24}>
              <section className="rounded-[22px] border border-[#EDF1F2] bg-white p-6 text-start shadow-[0_10px_35px_rgba(22,62,76,0.016)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <button type="button" className="text-[13px] text-[#399E9C] underline decoration-[#bfe3e2] underline-offset-4">
                    {t('bandDetails.occasion.usePrevious', { defaultValue: 'استخدام التوقيت السابق' })}
                  </button>
                  <div className="flex items-start gap-3 text-end">
                    <div>
                      <h3 className="text-[18px] font-medium text-[#284E5B]">{t('bandDetails.occasion.schedule.title')}</h3>
                      <p className="mt-1 text-[13px] text-[#96A5AB]">{t('bandDetails.occasion.schedule.description', { defaultValue: 'الوقت الحلو بيبدأ بموعد' })}</p>
                    </div>
                    <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
                      <CalendarDays className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <label className="block text-end">
                    <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">{t('bandDetails.occasion.schedule.time')}</span>
                    <div className="relative">
                      <select aria-label={t('bandDetails.occasion.schedule.time')} className="h-11 w-full appearance-none rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 pe-10 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]" onChange={(e) => setTimeId(e.target.value)} value={timeId}>
                        {occasionTimeOptions.map((option) => (<option key={option.id} value={option.id}>{t(option.labelKey)}</option>))}
                      </select>
                      <Clock3 className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#8AA7B1]" aria-hidden="true" />
                    </div>
                  </label>
                  <label className="block text-end">
                    <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">{t('bandDetails.occasion.schedule.day')}</span>
                    <select aria-label={t('bandDetails.occasion.schedule.day')} className="h-11 w-full rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]" onChange={(e) => setDayId(e.target.value)} value={dayId}>
                      {occasionDayOptions.map((option) => (<option key={option.id} value={option.id}>{t(option.labelKey)}</option>))}
                    </select>
                  </label>
                  <label className="block text-end">
                    <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">{t('bandDetails.occasion.schedule.date')}</span>
                    <div className="relative">
                      <select aria-label={t('bandDetails.occasion.schedule.date')} className="h-11 w-full appearance-none rounded-[10px] border border-[#E3EAEC] bg-[#FCFDFD] px-4 pe-10 text-[13px] text-[#244B59] outline-none focus:border-[#2AB4AA]" onChange={(e) => setDateId(e.target.value)} value={dateId}>
                        {occasionDateOptions.map((option) => (<option key={option.id} value={option.id}>{t(option.labelKey)}</option>))}
                      </select>
                      <CalendarDays className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-[#8AA7B1]" aria-hidden="true" />
                    </div>
                  </label>
                </div>

                <div className="mt-6 border-t border-[#EDF1F2] pt-6">
                  <div className="flex items-start justify-end gap-3 text-end">
                    <div>
                      <h3 className="text-[18px] font-medium text-[#284E5B]">{t('bandDetails.occasion.place.title')}</h3>
                      <p className="mt-1 text-[13px] text-[#96A5AB]">{t('bandDetails.occasion.place.description', { defaultValue: 'وين رح نشارككم الفرحة؟' })}</p>
                    </div>
                    <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_240px]">
                    <label className="block text-end">
                      <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">{t('bandDetails.occasion.place.address')}</span>
                      <input aria-label={t('bandDetails.occasion.place.address')} className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-4 text-[13px] text-[#3C5964] outline-none focus:border-[#2AB4AA]" onChange={(e) => setAddress(e.target.value)} value={address} />
                    </label>
                    <label className="block text-end">
                      <span className="mb-2 block text-[13px] font-medium text-[#5A737E]">{t('bandDetails.occasion.place.area')}</span>
                      <input aria-label={t('bandDetails.occasion.place.area')} className="h-11 w-full rounded-[10px] border border-[#DFE7E9] bg-white px-4 text-[13px] text-[#3C5964] outline-none focus:border-[#2AB4AA]" onChange={(e) => setArea(e.target.value)} value={area} />
                    </label>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 rounded-[10px] border border-[#DFEEE9] bg-[#EDF8F5] px-4 py-3 sm:flex-row-reverse sm:items-center sm:justify-between">
                    <div className="flex items-center justify-end gap-2 text-end">
                      <div>
                        <p className="text-[13px] font-medium text-[#48998E]">{t('bandDetails.occasion.transportCost', { defaultValue: 'تكلفة النقل' })}</p>
                        <p className="text-[11px] text-[#89A39C]">{t('bandDetails.occasion.transportCostHint', { defaultValue: 'تُحدد تكلفة النقل حسب المنطقة المختارة.' })}</p>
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
                    <h3 className="text-[18px] font-medium text-[#284E5B]">{t('bandDetails.occasion.type.title')}</h3>
                    <p className="mt-1 text-[13px] text-[#96A5AB]">{t('bandDetails.occasion.type.description')}</p>
                  </div>
                  <span className="flex size-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#EAF7F5] text-[#1AABA3]">
                    <Home className="size-5" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {occasionPlaceTypes.map((type) => {
                    const selected = placeType === type.id
                    return (
                      <label key={type.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-[13px] border px-4 py-4 text-end transition-colors ${selected ? 'border-[#2AB4AA] bg-[#F0FAF8] shadow-[inset_0_0_0_1.5px_#2AB4AA]' : 'border-[#E0E8EB] bg-white hover:border-[#b9dedd]'}`}>
                        <span className={`flex size-[17px] shrink-0 items-center justify-center rounded-full border ${selected ? 'border-[#1BAAA2] bg-[#1BAAA2]' : 'border-[#C8D4D9] bg-white'}`}>
                          {selected ? <span className="size-[7px] rounded-full bg-white" /> : null}
                        </span>
                        <div className="flex items-center gap-3">
                          <div>
                            <div className="text-[14px] font-bold text-[#244B59]">{t(type.titleKey)}</div>
                            <div className="mt-1 text-[11px] text-[#9AADB4]">{t(type.descriptionKey)}</div>
                          </div>
                          {type.id === 'outdoor' ? <Sun className={`size-6 ${selected ? 'text-[#1AA29A]' : 'text-[#8BA4AE]'}`} aria-hidden="true" /> : <Home className={`size-6 ${selected ? 'text-[#1AA29A]' : 'text-[#8BA4AE]'}`} aria-hidden="true" />}
                        </div>
                        <input checked={selected} className="sr-only" name="placeType" onChange={() => setPlaceType(type.id)} type="radio" value={type.id} />
                      </label>
                    )
                  })}
                </div>

                {placeType === 'outdoor' ? (
                  <div className="mt-8 space-y-6 border-t border-[#EDF1F2] pt-6">
                    <div>
                      <h4 className="text-end text-[14px] font-medium text-[#244B59]">{t('bandDetails.occasion.outdoorDetails.title', { defaultValue: 'تفاصيل المكان (خارجي)' })}</h4>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        {occasionOutdoorPlaces.map((place) => {
                          const selected = outdoorPlace === place.id
                          return (
                            <label key={place.id} className={`flex min-h-[46px] cursor-pointer items-center justify-end gap-3 rounded-[9px] border px-4 py-2 text-end ${selected ? 'border-[#79C9C2] bg-white shadow-[0_2px_7px_rgba(26,170,162,0.03)]' : 'border-[#E3E9EB] bg-white'}`}>
                              <span className={`text-[14px] ${selected ? 'text-[#217C78]' : 'text-[#64808A]'}`}>{t(place.labelKey)}</span>
                              <span className={`flex size-[15px] shrink-0 items-center justify-center rounded-full border ${selected ? 'border-[#21A99F]' : 'border-[#D0DADD]'}`}>
                                {selected ? <span className="size-[7px] rounded-full bg-[#21A99F]" /> : null}
                              </span>
                              <input checked={selected} className="sr-only" name="outdoorPlace" onChange={() => setOutdoorPlace(place.id)} type="radio" value={place.id} />
                            </label>
                          )
                        })}
                      </div>
                    </div>

                    <div className="rounded-[13px] border border-[#DBECE8] bg-[#FCFEFD] p-5">
                      <div className="flex items-start justify-end gap-3 text-end">
                        <div>
                          <h4 className="text-[14px] font-bold text-[#244B59]">{t('bandDetails.occasion.permits.title')}</h4>
                          <p className="mt-2 text-[11px] leading-6 text-[#879A9F]">{t('bandDetails.occasion.permits.description')}</p>
                        </div>
                        <span className="flex size-[31px] shrink-0 items-center justify-center rounded-[9px] bg-[#EAF7F5] text-[#1AABA3]">
                          <ShieldCheck className="size-5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="mt-4 space-y-0">
                        <label className="flex cursor-pointer items-center justify-end gap-3 py-2 text-end text-[13px] text-[#59717A]">
                          <span>{t('bandDetails.occasion.permits.hasPermit')}</span>
                          <input className="size-4 accent-[#1AA7A1]" name="permit" type="radio" />
                        </label>
                        <div className="border-t border-[#E6EFEC] pt-3">
                          <label className="flex cursor-pointer items-center justify-end gap-3 py-2 text-end text-[13px] text-[#59717A]">
                            <span>{t('bandDetails.occasion.permits.needHelp')}</span>
                            <input className="size-4 accent-[#1AA7A1]" name="permit" type="radio" />
                          </label>
                          <p className="pe-7 text-end text-[11px] text-[#96A5AB]">
                            {t('bandDetails.occasion.permits.helpHint', { defaultValue: 'فريق عالدقة بيتابع معك موضوع التصريح.' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}
              </section>
            </Reveal>

      
          </div>
        </div>
              <Reveal distance={16}>
              <div className="flex justify-start">
                <BandNextCta
                  disabled={createBooking.isPending}
                  label={t('bandDetails.occasion.submit')}
                  onClick={() => {
                    if (!isAuthenticated) {
                      navigate(buildLoginUrl(`${location.pathname}${location.search}`))
                      return
                    }
                    void handleConfirm()
                  }}
                />
              </div>
              {submitError ? (
                <p className="mt-3 text-start text-sm text-[#8E3448]" role="status">
                  {submitError}
                </p>
              ) : null}
            </Reveal>
      </div>

      <ReservationPhoneModal
        open={phoneModalOpen}
        initialPhone={useAuthStore.getState().user?.phone ?? ''}
        onClose={() => {
          setPhoneModalOpen(false)
          navigate(getBandSuccessRoute(detail.id), {
            state: createdBookingId ? { bookingId: createdBookingId } : undefined,
          })
        }}
        onConfirm={() => {
          setPhoneModalOpen(false)
          navigate(getBandSuccessRoute(detail.id), {
            state: createdBookingId ? { bookingId: createdBookingId } : undefined,
          })
        }}
      />
    </div>
  )
}
