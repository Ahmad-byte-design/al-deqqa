import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { BandDetail } from '../types/band-details.types'
import { isBackendBandId } from '../api/band-details.api'
import { useBandAvailability } from '../hooks/use-band-availability'
import { useBookingDraftStore } from '../store/booking-draft-store'

interface BandBookingSectionProps {
  detail: BandDetail
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseIsoDate(date: string): Date {
  return new Date(`${date}T00:00:00`)
}

function formatSlotLabel(startAt: string, locale: string): string {
  const date = new Date(startAt)
  if (Number.isNaN(date.getTime())) return startAt
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function BandBookingSection({ detail }: BandBookingSectionProps) {
  const { i18n, t } = useTranslation('common')
  const locale = i18n.language === 'ar' ? 'ar-EG' : 'en-US'
  const bandId = detail.backendId ?? detail.id
  const isDynamic = isBackendBandId(bandId)

  const { data: availability, isLoading: availabilityLoading } = useBandAvailability(
    isDynamic ? bandId : undefined,
  )

  const apiDays = availability?.days ?? []

  const fallbackDays = useMemo(() => {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start)
      date.setDate(start.getDate() + index)
      return toIsoDate(date)
    })
  }, [])

  const days = isDynamic && apiDays.length > 0 ? apiDays.map((d) => d.date) : fallbackDays

  const [selectedDateIso, setSelectedDateIso] = useState(() => toIsoDate(new Date()))
  const [selectedSlotStart, setSelectedSlotStart] = useState<string | null>(null)

  // When API window arrives, default to first available day (or keep current if in window).
  useEffect(() => {
    if (!isDynamic || apiDays.length === 0) return
    setSelectedDateIso((current) => {
      if (current && apiDays.some((d) => d.date === current)) return current
      return apiDays[0]?.date ?? current
    })
  }, [apiDays, isDynamic])

  const selectedDay = apiDays.find((d) => d.date === selectedDateIso)
  const dynamicSlots = selectedDay?.availableSlots ?? []

  const setAvailability = useBookingDraftStore((state) => state.setAvailability)

  useEffect(() => {
    if (!isDynamic) return
    const selectedSlot = dynamicSlots.find((slot) => slot.startAt === selectedSlotStart)
    setAvailability({
      dateIso: selectedDateIso,
      slotStartIso: selectedSlot?.startAt ?? null,
      slotEndIso: selectedSlot?.endAt ?? null,
    })
  }, [dynamicSlots, isDynamic, selectedDateIso, selectedSlotStart, setAvailability])

  const selectedDate = useMemo(() => parseIsoDate(selectedDateIso), [selectedDateIso])

  const monthYearLabel = useMemo(() => {
    if (Number.isNaN(selectedDate.getTime())) return ''
    return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(selectedDate)
  }, [locale, selectedDate])

  const selectedSummary = useMemo(() => {
    if (!isDynamic) return t(detail.bookingSelectedSummaryKey)
    if (Number.isNaN(selectedDate.getTime())) return ''
    const dateLabel = new Intl.DateTimeFormat(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(selectedDate)
    const slot = dynamicSlots.find((s) => s.startAt === selectedSlotStart)
    const slotLabel = slot ? formatSlotLabel(slot.startAt, locale) : ''
    return slotLabel ? `${dateLabel} - ${slotLabel}` : dateLabel
  }, [detail.bookingSelectedSummaryKey, dynamicSlots, isDynamic, locale, selectedDate, selectedSlotStart, t])

  return (
    <section
      aria-labelledby="band-booking-title"
      className="overflow-hidden rounded-[32px] bg-[#173B46] px-5 py-8 sm:px-8 sm:py-10 lg:rounded-[38px] lg:px-12 lg:py-14"
    >
      <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,722px)] xl:gap-16">
        <div className="order-2 rounded-[26px] bg-white p-5 shadow-[0_30px_55px_rgba(3,22,28,0.26)] sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-[39px] items-center justify-center rounded-[10px] bg-[#E4F5F3] text-[#1AA7A1]">
                <svg aria-hidden="true" fill="none" height="23" viewBox="0 0 24 24" width="23">
                  <path d="M3 8h18M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                  <path d="M16 2v4M8 2v4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                </svg>
              </div>
              <div className="text-start">
                <p className="text-[8px] text-[#87959A]">{monthYearLabel}</p>
                <p className="text-[11px] font-bold text-[#18343E]">{selectedSummary}</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {[
                { dir: 'prev', path: 'm15 6-6 6 6 6' },
                { dir: 'next', path: 'm9 6 6 6-6 6' },
              ].map(({ dir, path }) => (
                <button
                  aria-label={dir}
                  className="flex size-11 items-center justify-center rounded-lg border border-[#E2E8EA] text-[#718087] lg:size-[31px]"
                  key={dir}
                  type="button"
                  onClick={() => {
                    if (!isDynamic) return
                    const currentIndex = days.findIndex((d) => d === selectedDateIso)
                    const safeIndex = currentIndex >= 0 ? currentIndex : 0
                    const nextIndex = dir === 'next'
                      ? Math.min(days.length - 1, safeIndex + 1)
                      : Math.max(0, safeIndex - 1)
                    const next = days[nextIndex]
                    if (next) {
                      setSelectedDateIso(next)
                      setSelectedSlotStart(null)
                    }
                  }}
                >
                  <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17">
                    <path d={path} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
            {isDynamic
              ? days.map((iso) => {
                  const date = parseIsoDate(iso)
                  const selected = iso === selectedDateIso
                  const hasSlots = (apiDays.find((d) => d.date === iso)?.availableSlots.length ?? 0) > 0
                  const dayLabel = new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)
                  const dayNumber = new Intl.DateTimeFormat(locale, { day: 'numeric' }).format(date)
                  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'short' }).format(date)
                  return (
                    <button
                      aria-pressed={selected}
                      className={[
                        'relative min-h-[94px] rounded-[13px] border px-2 py-4 text-center transition-colors',
                        selected
                          ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white shadow-[0_9px_19px_rgba(26,167,161,0.25)]'
                          : hasSlots
                            ? 'border-[#E6EAEC] bg-white text-[#18343E] hover:border-[#1AA7A1]/40'
                            : 'border-dashed border-[#E6EAEC] bg-[#FAFBFB] text-[#8B989E]',
                      ].join(' ')}
                      key={iso}
                      onClick={() => {
                        setSelectedDateIso(iso)
                        setSelectedSlotStart(null)
                      }}
                      type="button"
                    >
                      {selected ? (
                        <span className="absolute -start-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-white text-[#1AA7A1] shadow-[0_3px_8px_rgba(23,59,70,0.2)]">
                          <svg aria-hidden="true" fill="none" height="12" viewBox="0 0 24 24" width="12">
                            <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          </svg>
                        </span>
                      ) : null}
                      <span className={`block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}>{dayLabel}</span>
                      <span className="mt-2 block text-[19px] font-medium leading-7">{dayNumber}</span>
                      <span className={`mt-1 block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}>{monthLabel}</span>
                    </button>
                  )
                })
              : detail.days.map((day, index) => {
                  const selected = day.state === 'selected'
                  const unavailable = day.state === 'unavailable'
                  return (
                    <button
                      aria-pressed={selected}
                      className={[
                        'relative min-h-[94px] rounded-[13px] border px-2 py-4 text-center transition-colors',
                        selected ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white shadow-[0_9px_19px_rgba(26,167,161,0.25)]' : '',
                        unavailable ? 'border-dashed border-[#E6EAEC] bg-[#FAFBFB] text-[#8B989E] opacity-50' : '',
                        !selected && !unavailable ? 'border-[#E6EAEC] bg-white text-[#18343E] hover:border-[#1AA7A1]/40' : '',
                      ].join(' ')}
                      disabled={unavailable}
                      key={day.id ?? index}
                      type="button"
                    >
                      {selected ? (
                        <span className="absolute -start-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-white text-[#1AA7A1] shadow-[0_3px_8px_rgba(23,59,70,0.2)]">
                          <svg aria-hidden="true" fill="none" height="12" viewBox="0 0 24 24" width="12">
                            <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          </svg>
                        </span>
                      ) : null}
                      <span className={`block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}>{t(day.dayLabelKey)}</span>
                      <span className="mt-2 block text-[19px] font-medium leading-7">{day.dayNumber}</span>
                      <span className={`mt-1 block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}>{t(day.monthLabelKey)}</span>
                    </button>
                  )
                })}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E7EBED]" />
            <p className="flex items-center gap-2 text-[9px] text-[#687C84]">
              {t('bandDetails.booking.availableTimes')}
              <svg aria-hidden="true" className="size-[18px] text-[#1AA7A1]" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.35" />
                <path d="M12 7v5l3 2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.35" />
              </svg>
            </p>
            <div className="h-px flex-1 bg-[#E7EBED]" />
          </div>

          <div className={`mt-5 flex flex-wrap justify-center gap-2 ${isDynamic ? 'max-h-[220px] overflow-y-auto pe-1' : ''}`}>
            {isDynamic ? (
              availabilityLoading ? (
                <p className="text-[12px] text-[#64767D]">{t('bandDetails.booking.loadingSlots', { defaultValue: 'جارٍ تحميل الأوقات المتاحة...' })}</p>
              ) : dynamicSlots.length === 0 ? (
                <p className="text-[12px] text-[#64767D]">{t('bandDetails.booking.noSlots', { defaultValue: 'لا توجد أوقات متاحة لهذا اليوم.' })}</p>
              ) : (
                dynamicSlots.map((slot) => {
                  const selected = slot.startAt === selectedSlotStart
                  const label = formatSlotLabel(slot.startAt, locale)
                  return (
                    <button
                      aria-pressed={selected}
                      className={[
                        'min-h-11 min-w-[99px] rounded-[10px] border px-4 text-[11px] font-medium transition-colors lg:min-h-[37px]',
                        selected
                          ? 'border-[#1AA7A1] bg-[#EAF8F7] text-[#0C726F]'
                          : 'border-[#DFE5E7] bg-white text-[#64767D] hover:border-[#1AA7A1]/40',
                      ].join(' ')}
                      key={slot.startAt}
                      onClick={() => setSelectedSlotStart(slot.startAt)}
                      type="button"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {selected ? (
                          <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 24 24" width="14">
                            <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                          </svg>
                        ) : null}
                        {label}
                      </span>
                    </button>
                  )
                })
              )
            ) : (
              detail.timeSlots.map((slot) => {
                const selected = slot.state === 'selected'
                return (
                  <button
                    aria-pressed={selected}
                    className={[
                      'min-h-11 min-w-[99px] rounded-[10px] border px-4 text-[9px] font-medium transition-colors lg:min-h-[37px]',
                      selected
                        ? 'border-[#1AA7A1] bg-[#EAF8F7] text-[#0C726F]'
                        : 'border-[#DFE5E7] bg-white text-[#64767D] hover:border-[#1AA7A1]/40',
                    ].join(' ')}
                    key={slot.id}
                    type="button"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {selected ? (
                        <svg aria-hidden="true" fill="none" height="14" viewBox="0 0 24 24" width="14">
                          <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                        </svg>
                      ) : null}
                      {t(slot.labelKey)}
                    </span>
                  </button>
                )
              })
            )}
          </div>

          <div className="mt-6 flex items-center justify-start gap-3 rounded-[11px] bg-[#F2F6F7] px-4 py-4 text-start">
            <p className="text-[9px] text-[#75868D]">{selectedSummary}</p>
            <span className="flex size-[27px] items-center justify-center rounded-full bg-[#1AA7A1] text-white">
              <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17">
                <path d="M5 12.5 9.5 17 19 7.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </svg>
            </span>
          </div>
        </div>

        <div className="order-1 text-start xl:order-1">
          <p className="text-[11px] font-semibold tracking-[0.03em] text-[#1AA7A1]">
            {t(detail.bookingEyebrowKey)}
          </p>
          <h2 className="mt-4 text-[clamp(2rem,4vw,2.125rem)] font-medium leading-tight text-white" id="band-booking-title">
            {t(detail.bookingTitleKey)}
            <span className="text-[#1AA7A1]">{t(detail.bookingTitleEmphasisKey)}</span>
          </h2>
          <p className="me-auto mt-6 max-w-[310px] text-[18px] leading-[1.7] text-[#A9BDC4]">
            {t(detail.bookingDescriptionKey)}
          </p>

          <div className="mt-10 flex flex-wrap justify-start gap-x-6 gap-y-3 text-[18px] text-[#A9BDC4]">
            <span className="inline-flex items-center gap-2">
              {t('bandDetails.booking.unavailable')}
              <span aria-hidden="true" className="size-[9px] rounded-full bg-[#657982]" />
            </span>
            <span className="inline-flex items-center gap-2">
              {t('bandDetails.booking.available')}
              <span aria-hidden="true" className="size-[9px] rounded-full border border-[#B8C9CE]" />
            </span>
            <span className="inline-flex items-center gap-2">
              {t('bandDetails.booking.selected')}
              <span aria-hidden="true" className="size-[9px] rounded-full bg-[#1AA7A1]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
