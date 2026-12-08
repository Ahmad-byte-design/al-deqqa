import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { catalogKeys, fetchEventTypes, fetchThemes } from '@/shared/api'
import { useAuthStore } from '@/features/auth/store/auth-store'
import { localizedBackendText } from '@/shared/lib/localized-text'
import {
  EVENT_OCCASIONS,
  EVENT_REGIONAL_GROUPS,
  EVENT_STYLES,
} from '../data/event-design-content'
import { MOCK_EVENT_TYPES, MOCK_THEMES } from '../data/event-design-mock-data'
import type {
  EventOccasionOption,
  EventRegionalGroup,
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

const STYLE_MATCHERS: Record<string, RegExp> = {
  asian: /asian|آسيوي/i,
  european: /europe|أوروبي/i,
  latin: /latin|لاتيني/i,
  african: /african|أفريقي/i,
  arab: /arab|عربي/i,
}

const REGIONAL_MATCHERS: Record<string, RegExp> = {
  gulf: /gulf|خليج/i,
  iraqi: /iraqi|عراق/i,
  egyptian: /egypt|مصري/i,
  levantine: /levant|شام/i,
  pakistani: /pakistan|باكستان/i,
  chinese: /chinese|صين/i,
  korean: /korean|كوري/i,
  indian: /indian|هند/i,
}

export function useEventDesignOptions() {
  const { i18n, t } = useTranslation('common')
  const isAuthenticated = useAuthStore((state) => Boolean(state.accessToken))

  const themesQuery = useQuery({
    queryKey: catalogKeys.themes,
    queryFn: ({ signal }) => fetchThemes(signal),
    staleTime: 5 * 60_000,
  })

  const eventTypesQuery = useQuery({
    queryKey: catalogKeys.eventTypes,
    queryFn: ({ signal }) => fetchEventTypes(signal),
    enabled: isAuthenticated,
    staleTime: 5 * 60_000,
  })

  const themes = useMemo(() => (themesQuery.data?.length ? themesQuery.data : MOCK_THEMES), [themesQuery.data])
  const eventTypes = useMemo(() => (eventTypesQuery.data?.length ? eventTypesQuery.data : MOCK_EVENT_TYPES), [eventTypesQuery.data])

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

  const styles = useMemo<EventStyleOption[]>(() => {
    return EVENT_STYLES.map((option) => {
      const match = themes.find((theme) => STYLE_MATCHERS[option.id]?.test(theme.name))
      return {
        ...option,
        backendId: match?.id,
        label: match
          ? localizedBackendText(i18n.language, t(option.labelKey), match.name)
          : undefined,
      }
    })
  }, [i18n.language, t, themes])

  const regionalGroups = useMemo<EventRegionalGroup[]>(() => {
    const allStyles = themes.flatMap((theme) => theme.styles ?? [])
    return EVENT_REGIONAL_GROUPS.map((group) => ({
      ...group,
      options: group.options.map((option) => {
        const match = allStyles.find((style) => REGIONAL_MATCHERS[option.id]?.test(style.name))
        return {
          ...option,
          backendId: match?.id,
          label: match
            ? localizedBackendText(i18n.language, t(option.labelKey), match.name)
            : undefined,
        }
      }),
    }))
  }, [i18n.language, t, themes])

  return {
    occasions,
    styles,
    regionalGroups,
    eventTypesQuery,
    themesQuery,
  }
}
