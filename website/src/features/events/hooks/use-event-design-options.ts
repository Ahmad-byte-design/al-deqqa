import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { catalogKeys, fetchEventTypes } from '@/shared/api'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { localizedBackendText } from '@/shared/lib/localized-text'
import {
  EVENT_OCCASIONS,
  EVENT_TYPE_OPTIONS,
} from '../data/event-design-content'
import { MOCK_EVENT_TYPES } from '../data/event-design-mock-data'
import type {
  EventOccasionOption,
  EventStyleOption,
} from '../types/event-design.types'

const OCCASION_MATCHERS: Record<string, RegExp> = {
  birthday: /birthday|عيد ميلاد/i,
  engagement: /engagement|خطوب/i,
  graduation: /graduation|تخرج/i,
  wedding: /wedding|زفاف|عرس/i,
  homecoming: /homecoming|عودة|استقبال/i,
  opening: /opening|افتتاح/i,
}

export function useEventDesignOptions() {
  const { i18n, t } = useTranslation('common')
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const eventTypesQuery = useQuery({
    queryKey: catalogKeys.eventTypes,
    queryFn: ({ signal }) => fetchEventTypes(signal),
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  const eventTypes = useMemo(
    () => (eventTypesQuery.data?.length ? eventTypesQuery.data : MOCK_EVENT_TYPES),
    [eventTypesQuery.data],
  )

  const occasions = useMemo<EventOccasionOption[]>(() => {
    return EVENT_OCCASIONS.map((option) => {
      const match = eventTypes.find((type) => OCCASION_MATCHERS[option.id]?.test(type.name))
      return {
        ...option,
        backendId: match?.id,
        label: match
          ? localizedBackendText(i18n.language, t(option.labelKey), match.name)
          : undefined,
      }
    })
  }, [eventTypes, i18n.language, t])

  // Types (first section)
  const typeOptions = useMemo<EventStyleOption[]>(() => {
    return EVENT_TYPE_OPTIONS.map((option) => ({
      ...option,
      label: t(option.labelKey),
    }))
  }, [t])

  return {
    occasions,
    typeOptions,
    eventTypesQuery,
  }
}