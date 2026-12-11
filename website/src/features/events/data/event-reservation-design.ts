import type { TFunction } from 'i18next'
import { occasionOutdoorPlaces } from '@/features/band-details/data/occasion-content'
import type {
  ReservationDesignRow,
  ReservationDesignValue,
} from '@/features/reservations/data/reservations-content'
import type { PerformanceCustomization } from '../store/event-design-store'

interface LabelledOption {
  label?: string
  labelKey?: string
}

export interface EventReservationDesignInput {
  occasion?: LabelledOption
  types: LabelledOption[]
  themes: LabelledOption[]
  bandName?: string
  performances: {
    name: string
    customization?: PerformanceCustomization
  }[]
  songs: string[]
  addons: {
    name: string
    quantity: number
  }[]
  guestCount: string
  durationMinutes: string
  eventDate: string
  startTime: string
  venueType: 'indoor' | 'outdoor'
  venueAddress: string
  venueArea: string
  outdoorPlace?: string
  permitChoice?: 'hasPermit' | 'needHelp' | ''
  specialRequest: string
  extraSongRequest: string
  locale: string
  t: TFunction
}

function toValues(options: LabelledOption[]): ReservationDesignValue[] {
  return options.map((option) => ({
    label: option.label,
    labelKey: option.labelKey,
  }))
}

function formatSchedule(
  eventDate: string,
  startTime: string,
  locale: string,
): string {
  if (!eventDate) return startTime

  const date = new Date(`${eventDate}T00:00:00`)
  const formattedDate = Number.isNaN(date.getTime())
    ? eventDate
    : new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date)

  return [formattedDate, startTime].filter(Boolean).join(' · ')
}

const LINEUP_LABEL_KEYS: Record<
  PerformanceCustomization['lineup'],
  string
> = {
  any: 'events.design.flow.program.customize.lineupAny',
  mixed: 'events.design.flow.program.customize.lineupMixed',
  female: 'events.design.flow.program.customize.lineupFemale',
  male: 'events.design.flow.program.customize.lineupMale',
}

function formatSegmentCustomization(
  name: string,
  customization: PerformanceCustomization,
  t: TFunction,
): ReservationDesignValue {
  const performers = customization.performersCount
    ? t('events.design.flow.program.performersCount', {
        count: Number(customization.performersCount),
      })
    : ''

  const parts = [
    t(LINEUP_LABEL_KEYS[customization.lineup]),
    customization.durationMinutes
      ? `${customization.durationMinutes} ${t('events.design.flow.summary.minutes')}`
      : '',
    performers,
    customization.startTime,
    customization.songRequest.trim(),
    customization.shoutout.trim(),
    customization.notes.trim(),
  ].filter(Boolean)

  return {
    label: parts.length ? `${name}: ${parts.join(' · ')}` : name,
  }
}

/**
 * Builds the durable snapshot of a custom event request that is shown in the
 * "My bookings" details panel. Fixed labels use translation keys so the panel
 * follows the active language; backend-provided names are stored as-is.
 */
export function buildEventReservationDesign({
  occasion,
  types,
  themes,
  bandName,
  performances,
  songs,
  addons,
  guestCount,
  durationMinutes,
  eventDate,
  startTime,
  venueType,
  venueAddress,
  venueArea,
  outdoorPlace,
  permitChoice,
  specialRequest,
  extraSongRequest,
  locale,
  t,
}: EventReservationDesignInput): ReservationDesignRow[] {
  const rows: ReservationDesignRow[] = []

  if (occasion) {
    rows.push({
      labelKey: 'events.design.flow.summary.occasion',
      values: toValues([occasion]),
    })
  }

  if (types.length) {
    rows.push({
      labelKey: 'events.design.sections.style.title',
      values: toValues(types),
    })
  }

  if (themes.length) {
    rows.push({
      labelKey: 'events.design.sections.regional.title',
      values: toValues(themes),
    })
  }

  if (bandName?.trim()) {
    rows.push({
      labelKey: 'events.design.flow.summary.band',
      values: [{ label: bandName.trim() }],
    })
  }

  const performanceValues = performances.map((performance) =>
    performance.customization
      ? formatSegmentCustomization(
          performance.name,
          performance.customization,
          t,
        )
      : { label: performance.name },
  )
  if (performanceValues.length) {
    rows.push({
      labelKey: 'events.design.flow.summary.performances',
      values: performanceValues,
    })
  }

  if (songs.length) {
    rows.push({
      labelKey: 'events.design.flow.program.songsTitle',
      values: songs.map((song) => ({ label: song })),
    })
  }

  if (addons.length) {
    rows.push({
      labelKey: 'events.design.flow.program.addonsTitle',
      values: addons.map((addon) => ({
        label: `${addon.name} × ${addon.quantity}`,
      })),
    })
  }

  const schedule = formatSchedule(eventDate, startTime, locale)
  if (schedule) {
    rows.push({
      labelKey: 'events.design.flow.summary.schedule',
      values: [{ label: schedule }],
    })
  }

  rows.push({
    labelKey: 'events.design.flow.details.venueType',
    values: [{ labelKey: `events.design.flow.details.${venueType}` }],
  })

  if (venueAddress.trim()) {
    rows.push({
      labelKey: 'events.design.flow.details.venueAddress',
      values: [{ label: venueAddress.trim() }],
    })
  }

  if (venueArea.trim()) {
    rows.push({
      labelKey: 'reservations.details.venueArea',
      values: [{ label: venueArea.trim() }],
    })
  }

  const outdoorPlaceOption = occasionOutdoorPlaces.find(
    (place) => place.id === outdoorPlace,
  )
  if (venueType === 'outdoor' && outdoorPlaceOption) {
    rows.push({
      labelKey: 'bandDetails.occasion.outdoorDetails.title',
      values: [{ labelKey: outdoorPlaceOption.labelKey }],
    })
  }

  if (venueType === 'outdoor' && permitChoice) {
    rows.push({
      labelKey: 'bandDetails.occasion.permits.title',
      values: [
        { labelKey: `bandDetails.occasion.permits.${permitChoice}` },
      ],
    })
  }

  if (guestCount) {
    rows.push({
      labelKey: 'events.design.flow.details.guestCount',
      values: [
        {
          label: `${guestCount} ${t('events.design.flow.summary.guests')}`,
        },
      ],
    })
  }

  if (durationMinutes) {
    rows.push({
      labelKey: 'events.design.flow.details.durationMinutes',
      values: [
        {
          label: `${durationMinutes} ${t('events.design.flow.summary.minutes')}`,
        },
      ],
    })
  }

  if (specialRequest.trim()) {
    rows.push({
      labelKey: 'events.design.flow.details.specialRequest',
      values: [{ label: specialRequest.trim() }],
    })
  }

  if (extraSongRequest.trim()) {
    rows.push({
      labelKey: 'events.design.flow.details.extraSongRequest',
      values: [{ label: extraSongRequest.trim() }],
    })
  }

  return rows
}
