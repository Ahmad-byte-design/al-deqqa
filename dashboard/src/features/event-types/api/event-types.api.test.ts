import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '@/lib/api'
import {
  createEventType,
  deleteEventType,
  listEventTypes,
  updateEventType,
} from './event-types.api'

vi.mock('@/lib/api', () => ({
  apiClient: {
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}))

const eventType = {
  id: 'event-1',
  name: 'Wedding',
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-02T00:00:00.000Z',
}

describe('event types API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns the plain event type array without query parameters', async () => {
    vi.mocked(apiClient.get).mockResolvedValue({ data: [eventType] })

    await expect(listEventTypes()).resolves.toEqual([eventType])
    expect(apiClient.get).toHaveBeenCalledOnce()
    expect(apiClient.get).toHaveBeenCalledWith('/event-types')
  })

  it('creates an event type using the supported request body', async () => {
    vi.mocked(apiClient.post).mockResolvedValue({ data: eventType })

    await expect(createEventType('Wedding')).resolves.toEqual(eventType)
    expect(apiClient.post).toHaveBeenCalledOnce()
    expect(apiClient.post).toHaveBeenCalledWith('/event-types', {
      name: 'Wedding',
    })
  })

  it('updates an event type using its ID and the supported request body', async () => {
    vi.mocked(apiClient.patch).mockResolvedValue({ data: eventType })

    await expect(updateEventType('event-1', 'Wedding')).resolves.toEqual(
      eventType
    )
    expect(apiClient.patch).toHaveBeenCalledOnce()
    expect(apiClient.patch).toHaveBeenCalledWith('/event-types/event-1', {
      name: 'Wedding',
    })
  })

  it('deletes an event type using the supported endpoint', async () => {
    vi.mocked(apiClient.delete).mockResolvedValue({ status: 204 })

    await expect(deleteEventType('event-1')).resolves.toBeUndefined()
    expect(apiClient.delete).toHaveBeenCalledOnce()
    expect(apiClient.delete).toHaveBeenCalledWith('/event-types/event-1')
  })
})
