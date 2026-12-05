import { useTranslation } from 'react-i18next'
import { EventDesignSection } from './event-design-section'
import type { ApiBand, ApiPerformance } from '@/shared/api'
import type { EventDesignDraft } from '../store/event-design-store'

interface EventReviewStepProps {
  draft: EventDesignDraft
  occasionLabel: string
  styleLabels: string[]
  regionalLabels: string[]
  band: ApiBand | undefined
  performances: ApiPerformance[]
  onEditStep: (step: EventDesignDraft['currentStep']) => void
}

function ReviewLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-[#E6ECEB] py-3 last:border-b-0">
      <dt className="text-xs font-medium text-[#718489]">{label}</dt>
      <dd className="text-sm font-semibold leading-6 text-event-heading">
        {value}
      </dd>
    </div>
  )
}

export function EventReviewStep({
  draft,
  occasionLabel,
  styleLabels,
  regionalLabels,
  band,
  performances,
  onEditStep,
}: EventReviewStepProps) {
  const { t } = useTranslation('common')
  const selectedPerformances = performances.filter((performance) =>
    draft.selectedPerformanceIds.includes(performance.id),
  )
  const selectedSongs = band?.songs?.filter((song) =>
    draft.selectedSongIds.includes(song.id),
  ) ?? []
  const selectedAddons = band?.addons?.filter(
    (addon) =>
      addon.isActive !== false && draft.selectedAddonIds.includes(addon.id),
  ) ?? []
  const notSelected = t('events.design.flow.summary.notSelected')

  return (
    <div className="flex flex-col gap-6">
      <EventDesignSection
        headingId="event-review-preferences-heading"
        helper={t('events.design.flow.review.editHint')}
        number={1}
        title={t('events.design.stepper.preferences')}
      >
        <dl className="divide-y divide-[#E6ECEB]">
          <ReviewLine
            label={t('events.design.flow.summary.occasion')}
            value={occasionLabel || notSelected}
          />
          <ReviewLine
            label={t('events.design.sections.style.title')}
            value={styleLabels.length ? styleLabels.join('، ') : notSelected}
          />
          <ReviewLine
            label={t('events.design.sections.regional.title')}
            value={regionalLabels.length ? regionalLabels.join('، ') : notSelected}
          />
          <ReviewLine
            label={t('events.design.flow.summary.schedule')}
            value={
              draft.eventDate && draft.startTime
                ? `${draft.eventDate} · ${draft.startTime}`
                : notSelected
            }
          />
        </dl>
        <button
          className="mt-3 text-sm font-bold text-[#218E91] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
          onClick={() => onEditStep('preferences')}
          type="button"
        >
          {t('events.design.flow.review.edit')}
        </button>
      </EventDesignSection>

      <EventDesignSection
        headingId="event-review-program-heading"
        helper={t('events.design.flow.review.editHint')}
        number={2}
        title={t('events.design.stepper.program')}
      >
        <dl className="divide-y divide-[#E6ECEB]">
          <ReviewLine
            label={t('events.design.flow.summary.band')}
            value={band?.name?.trim() || notSelected}
          />
          <ReviewLine
            label={t('events.design.flow.summary.performances')}
            value={
              selectedPerformances.length
                ? selectedPerformances.map((item) => item.name).join('، ')
                : notSelected
            }
          />
          <ReviewLine
            label={t('events.design.flow.program.songsTitle')}
            value={
              selectedSongs.length
                ? selectedSongs.map((song) => song.title).join('، ')
                : notSelected
            }
          />
          <ReviewLine
            label={t('events.design.flow.program.addonsTitle')}
            value={
              selectedAddons.length
                ? selectedAddons
                    .map(
                      (addon) =>
                        `${addon.name} × ${draft.addonQuantities[addon.id] ?? 1}`,
                    )
                    .join('، ')
                : notSelected
            }
          />
        </dl>
        <button
          className="mt-3 text-sm font-bold text-[#218E91] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
          onClick={() => onEditStep('program')}
          type="button"
        >
          {t('events.design.flow.review.edit')}
        </button>
      </EventDesignSection>

      <EventDesignSection
        headingId="event-review-details-heading"
        helper={t('events.design.flow.review.editHint')}
        number={3}
        title={t('events.design.stepper.details')}
      >
        <dl className="divide-y divide-[#E6ECEB]">
          <ReviewLine
            label={t('events.design.flow.details.placeTitle')}
            value={draft.venueAddress}
          />
          <ReviewLine
            label={t('events.design.flow.summary.schedule')}
            value={
              draft.eventDate && draft.startTime
                ? `${draft.eventDate} · ${draft.startTime}`
                : notSelected
            }
          />
          <ReviewLine
            label={t('events.design.flow.details.venueType')}
            value={t(`events.design.flow.details.${draft.venueType}`)}
          />
          <ReviewLine
            label={t('events.design.flow.details.guestCount')}
            value={draft.guestCount}
          />
          <ReviewLine
            label={t('events.design.flow.details.durationMinutes')}
            value={draft.durationMinutes}
          />
          <ReviewLine
            label={t('events.design.flow.details.extraSongRequest')}
            value={
              draft.extraSongRequest.trim() ||
              t('events.design.flow.summary.notSelected')
            }
          />
          {draft.specialRequest.trim() ? (
            <ReviewLine
              label={t('events.design.flow.details.specialRequest')}
              value={draft.specialRequest.trim()}
            />
          ) : null}
        </dl>
        <button
          className="mt-3 text-sm font-bold text-[#218E91] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-event-heading"
          onClick={() => onEditStep('details')}
          type="button"
        >
          {t('events.design.flow.review.edit')}
        </button>
      </EventDesignSection>

      <p className="rounded-xl border border-[#E8DCCB] bg-[#FFF9F1] px-4 py-3 text-sm leading-6 text-[#675C50]">
        {t('events.design.flow.review.priceNotice')}
      </p>
    </div>
  )
}
