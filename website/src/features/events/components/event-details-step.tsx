import { useTranslation } from 'react-i18next'
import { EventDesignSection } from './event-design-section'
import type { EventDesignDraft } from '../store/event-design-store'

interface EventDetailsStepProps {
  draft: EventDesignDraft
  onChange: (draft: Partial<EventDesignDraft>) => void
}

export function EventDetailsStep({ draft, onChange }: EventDetailsStepProps) {
  const { t } = useTranslation('common')
  const requiresSchedule =
    draft.scheduleUnknown || !draft.eventDate || !draft.startTime
  const now = new Date()
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')

  return (
    <div className="flex flex-col gap-6">
      {requiresSchedule ? (
        <EventDesignSection
          headingId="event-details-schedule-heading"
          helper={t('events.design.flow.details.scheduleHelper')}
          number={1}
          title={t('events.design.sections.schedule.title')}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm font-medium text-event-heading">
              {t('events.design.sections.schedule.date')}
              <input
                className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                dir="ltr"
                min={today}
                onChange={(event) =>
                  onChange({
                    eventDate: event.target.value,
                    scheduleUnknown: false,
                  })
                }
                required
                type="date"
                value={draft.eventDate}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium text-event-heading">
              {t('events.design.sections.schedule.startTime')}
              <input
                className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-3 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
                dir="ltr"
                onChange={(event) =>
                  onChange({
                    startTime: event.target.value,
                    scheduleUnknown: false,
                  })
                }
                required
                type="time"
                value={draft.startTime}
              />
            </label>
          </div>
        </EventDesignSection>
      ) : null}

      <EventDesignSection
        headingId="event-details-place-heading"
        helper={t('events.design.flow.details.placeHelper')}
        number={2}
        title={t('events.design.flow.details.placeTitle')}
      >
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-medium text-event-heading">
            {t('events.design.flow.details.venueType')}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(['indoor', 'outdoor'] as const).map((type) => (
              <label
                className={[
                  'flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium text-event-heading transition-colors',
                  draft.venueType === type
                    ? 'border-event-heading bg-[#F0F7F6]'
                    : 'border-event-option-border bg-white hover:border-event-heading/35',
                ].join(' ')}
                key={type}
              >
                {t(`events.design.flow.details.${type}`)}
                <input
                  checked={draft.venueType === type}
                  className="size-4 accent-event-heading"
                  name="event-venue-type"
                  onChange={() => onChange({ venueType: type })}
                  type="radio"
                  value={type}
                />
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-2 text-sm font-medium text-event-heading">
          {t('events.design.flow.details.venueAddress')}
          <input
            autoComplete="street-address"
            className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-4 text-base text-event-heading outline-none transition placeholder:text-[#78888C] focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
            onChange={(event) => onChange({ venueAddress: event.target.value })}
            placeholder={t('events.design.flow.details.venueAddressPlaceholder')}
            required
            value={draft.venueAddress}
          />
        </label>

        <label className="flex max-w-[320px] flex-col gap-2 text-sm font-medium text-event-heading">
          {t('events.design.flow.details.guestCount')}
          <input
            className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-4 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
            min="1"
            onChange={(event) => onChange({ guestCount: event.target.value })}
            required
            type="number"
            value={draft.guestCount}
          />
        </label>

        <label className="flex max-w-[320px] flex-col gap-2 text-sm font-medium text-event-heading">
          {t('events.design.flow.details.durationMinutes')}
          <input
            className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-4 text-base text-event-heading outline-none transition focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
            min="1"
            onChange={(event) =>
              onChange({ durationMinutes: event.target.value })
            }
            required
            type="number"
            value={draft.durationMinutes}
          />
        </label>
      </EventDesignSection>

      <EventDesignSection
        headingId="event-details-request-heading"
        helper={t('events.design.flow.details.requestHelper')}
        number={3}
        title={t('events.design.flow.details.requestTitle')}
      >
        <label className="flex flex-col gap-2 text-sm font-medium text-event-heading">
          {t('events.design.flow.details.specialRequest')}
          <textarea
            className="min-h-28 w-full resize-y rounded-xl border border-[#DCE5E4] bg-white px-4 py-3 text-base text-event-heading outline-none transition placeholder:text-[#78888C] focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
            onChange={(event) =>
              onChange({ specialRequest: event.target.value })
            }
            placeholder={t('events.design.flow.details.specialRequestPlaceholder')}
            value={draft.specialRequest}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-medium text-event-heading">
            {t('events.design.flow.details.extraSongRequest')}
            <input
              className="h-12 w-full rounded-xl border border-[#DCE5E4] bg-white px-4 text-base text-event-heading outline-none transition placeholder:text-[#78888C] focus:border-event-heading/60 focus:ring-2 focus:ring-event-heading/10"
              onChange={(event) =>
                onChange({ extraSongRequest: event.target.value })
              }
              placeholder={t(
                'events.design.flow.details.extraSongRequestPlaceholder',
              )}
              value={draft.extraSongRequest}
            />
        </label>
      </EventDesignSection>
    </div>
  )
}
