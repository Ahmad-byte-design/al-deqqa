import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { getEventTypeErrorMessage } from '../event-types.utils'
import {
  createEventType,
  deleteEventType,
  listEventTypes,
  updateEventType,
} from './event-types.api'
import { eventTypeKeys } from './keys'

export function useEventTypesQuery() {
  return useQuery({
    queryKey: eventTypeKeys.list(),
    queryFn: listEventTypes,
  })
}

function useInvalidateEventTypes() {
  const queryClient = useQueryClient()

  return () =>
    queryClient.invalidateQueries({ queryKey: eventTypeKeys.lists() })
}

export function useCreateEventTypeMutation() {
  const invalidateEventTypes = useInvalidateEventTypes()

  return useMutation({
    mutationFn: (name: string) => createEventType(name),
    onSuccess: invalidateEventTypes,
    onError: (error) => toast.error(getEventTypeErrorMessage(error, 'save')),
  })
}

export function useUpdateEventTypeMutation() {
  const invalidateEventTypes = useInvalidateEventTypes()

  return useMutation({
    mutationFn: ({
      eventTypeId,
      name,
    }: {
      eventTypeId: string
      name: string
    }) => updateEventType(eventTypeId, name),
    onSuccess: invalidateEventTypes,
    onError: (error) => toast.error(getEventTypeErrorMessage(error, 'save')),
  })
}

export function useDeleteEventTypeMutation() {
  const invalidateEventTypes = useInvalidateEventTypes()

  return useMutation({
    mutationFn: (eventTypeId: string) => deleteEventType(eventTypeId),
    onSuccess: invalidateEventTypes,
    onError: (error) => toast.error(getEventTypeErrorMessage(error, 'delete')),
  })
}
