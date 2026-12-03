import { useTranslation } from 'react-i18next'
import type { BandDetail } from '../types/band-details.types'

interface BandBookingSectionProps {
  detail: BandDetail
}

export function BandBookingSection({ detail }: BandBookingSectionProps) {
  const { t } = useTranslation('common')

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
                  <path
                    d="M3 8h18M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                  <path
                    d="M16 2v4M8 2v4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                  />
                </svg>
              </div>
              <div className="text-start">
                <p className="text-[8px] text-[#87959A]">{t('bandDetails.months.may')} 2024</p>
                <p className="text-[11px] font-bold text-[#18343E]">
                  {t(detail.bookingSelectedSummaryKey)}
                </p>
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
                >
                  <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17">
                    <path
                      d={path}
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {detail.days.map((day) => {
              const selected = day.state === 'selected'
              const unavailable = day.state === 'unavailable'
              return (
                <button
                  aria-pressed={selected}
                  className={[
                    'relative min-h-[94px] rounded-[13px] border px-2 py-4 text-center transition-colors',
                    selected
                      ? 'border-[#1AA7A1] bg-[#1AA7A1] text-white shadow-[0_9px_19px_rgba(26,167,161,0.25)]'
                      : '',
                    unavailable
                      ? 'border-dashed border-[#E6EAEC] bg-[#FAFBFB] text-[#8B989E] opacity-50'
                      : '',
                    !selected && !unavailable
                      ? 'border-[#E6EAEC] bg-white text-[#18343E] hover:border-[#1AA7A1]/40'
                      : '',
                  ].join(' ')}
                  disabled={unavailable}
                  key={day.id}
                  type="button"
                >
                  {selected ? (
                    <span className="absolute -start-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-white text-[#1AA7A1] shadow-[0_3px_8px_rgba(23,59,70,0.2)]">
                      <svg aria-hidden="true" fill="none" height="12" viewBox="0 0 24 24" width="12">
                        <path
                          d="M5 12.5 9.5 17 19 7.5"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    </span>
                  ) : null}
                  <span
                    className={`block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}
                  >
                    {t(day.dayLabelKey)}
                  </span>
                  <span className="mt-2 block text-[19px] font-medium leading-7">
                    {day.dayNumber}
                  </span>
                  <span
                    className={`mt-1 block text-[8px] ${selected ? 'text-white/75' : 'text-[#8B989E]'}`}
                  >
                    {t(day.monthLabelKey)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E7EBED]" />
            <p className="flex items-center gap-2 text-[9px] text-[#687C84]">
              {t('bandDetails.booking.availableTimes')}
              <svg
                aria-hidden="true"
                className="size-[18px] text-[#1AA7A1]"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.35" />
                <path
                  d="M12 7v5l3 2"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.35"
                />
              </svg>
            </p>
            <div className="h-px flex-1 bg-[#E7EBED]" />
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {detail.timeSlots.map((slot) => {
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
                        <path
                          d="M5 12.5 9.5 17 19 7.5"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                        />
                      </svg>
                    ) : null}
                    {t(slot.labelKey)}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="mt-6 flex items-center justify-start gap-3 rounded-[11px] bg-[#F2F6F7] px-4 py-4 text-start">
            <p className="text-[9px] text-[#75868D]">{t(detail.bookingSelectedSummaryKey)}</p>
            <span className="flex size-[27px] items-center justify-center rounded-full bg-[#1AA7A1] text-white">
              <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17">
                <path
                  d="M5 12.5 9.5 17 19 7.5"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </div>
        </div>

        <div className="order-1 text-start xl:order-1">
          <p className="text-[11px] font-semibold tracking-[0.03em] text-[#1AA7A1]">
            {t(detail.bookingEyebrowKey)}
          </p>
          <h2
            className="mt-4 text-[clamp(2rem,4vw,2.125rem)] font-medium leading-tight text-white"
            id="band-booking-title"
          >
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
