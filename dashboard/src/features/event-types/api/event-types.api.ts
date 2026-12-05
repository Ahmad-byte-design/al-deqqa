import { apiClient } from '@/lib/api'
import type { EventType } from '../types'

export async function listEventTypes(): Promise<EventType[]> {
  const { data } = await apiClient.get<EventType[]>('/event-types')
  return data
}

export async function createEventType(name: string): Promise<EventType> {
  const { data } = await apiClient.post<EventType>('/event-types', { name })
  return data
}

export async function updateEventType(
  eventTypeId: string,
  name: string
): Promise<EventType> {
  const { data } = await apiClient.patch<EventType>(
    `/event-types/${eventTypeId}`,
    { name }
  )
  return data
}

export async function deleteEventType(eventTypeId: string): Promise<void> {
  await apiClient.delete(`/event-types/${eventTypeId}`)
}
