import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import type { EventType } from '../types'
import { DeleteEventTypeDialog } from './delete-event-type-dialog'
import { EventTypeFormDialog } from './event-type-form-dialog'

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  update: vi.fn(),
  remove: vi.fn(),
}))

vi.mock('../api/hooks', () => ({
  useCreateEventTypeMutation: () => ({
    mutateAsync: mocks.create,
    isPending: false,
  }),
  useUpdateEventTypeMutation: () => ({
    mutateAsync: mocks.update,
    isPending: false,
  }),
  useDeleteEventTypeMutation: () => ({
    mutateAsync: mocks.remove,
    isPending: false,
  }),
}))

vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}))

const eventType: EventType = {
  id: 'event-1',
  name: 'Wedding',
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-02T00:00:00.000Z',
}

function apiError(status: number) {
  return Object.assign(new Error('Request failed'), {
    isAxiosError: true,
    response: { status },
  })
}

describe('event type dialogs', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('creates with a trimmed name and closes after success', async () => {
    mocks.create.mockResolvedValue(eventType)
    const onOpenChange = vi.fn()
    const screen = await render(
      <EventTypeFormDialog open onOpenChange={onOpenChange} />
    )

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'اسم المناسبة' }),
      '  Wedding  '
    )
    await userEvent.click(screen.getByRole('button', { name: 'إنشاء النوع' }))

    await vi.waitFor(() => expect(mocks.create).toHaveBeenCalledWith('Wedding'))
    expect(toast.success).toHaveBeenCalledWith('تم إنشاء نوع المناسبة بنجاح')
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('keeps the create dialog open and shows a permission error after failure', async () => {
    mocks.create.mockRejectedValue(apiError(403))
    const onOpenChange = vi.fn()
    const screen = await render(
      <EventTypeFormDialog open onOpenChange={onOpenChange} />
    )

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'اسم المناسبة' }),
      'Wedding'
    )
    await userEvent.click(screen.getByRole('button', { name: 'إنشاء النوع' }))

    await expect.element(screen.getByRole('alert')).toHaveTextContent('صلاحية')
    await expect.element(screen.getByRole('dialog')).toBeInTheDocument()
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('prefills edits and skips the request when the normalized name is unchanged', async () => {
    const onOpenChange = vi.fn()
    const screen = await render(
      <EventTypeFormDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await expect
      .element(screen.getByRole('textbox', { name: 'اسم المناسبة' }))
      .toHaveValue('Wedding')
    await userEvent.click(screen.getByRole('button', { name: 'حفظ التعديلات' }))

    expect(mocks.update).not.toHaveBeenCalled()
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('updates an event type and closes after success', async () => {
    mocks.update.mockResolvedValue({ ...eventType, name: 'Conference' })
    const onOpenChange = vi.fn()
    const screen = await render(
      <EventTypeFormDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'اسم المناسبة' }),
      'Conference'
    )
    await userEvent.click(screen.getByRole('button', { name: 'حفظ التعديلات' }))

    await vi.waitFor(() =>
      expect(mocks.update).toHaveBeenCalledWith({
        eventTypeId: 'event-1',
        name: 'Conference',
      })
    )
    expect(toast.success).toHaveBeenCalledWith('تم تحديث نوع المناسبة بنجاح')
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('keeps an update dialog open and shows validation errors on failure', async () => {
    mocks.update.mockRejectedValue(apiError(403))
    const onOpenChange = vi.fn()
    const screen = await render(
      <EventTypeFormDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.fill(
      screen.getByRole('textbox', { name: 'اسم المناسبة' }),
      'Conference'
    )
    await userEvent.click(screen.getByRole('button', { name: 'حفظ التعديلات' }))

    await expect.element(screen.getByRole('alert')).toHaveTextContent('صلاحية')
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('deletes after success', async () => {
    mocks.remove.mockResolvedValue(undefined)
    const onOpenChange = vi.fn()
    const screen = await render(
      <DeleteEventTypeDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.click(screen.getByRole('button', { name: 'حذف النوع' }))

    await vi.waitFor(() => expect(mocks.remove).toHaveBeenCalledWith('event-1'))
    expect(toast.success).toHaveBeenCalledWith('تم حذف نوع المناسبة بنجاح')
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })

  it('keeps delete confirmation open with a booking conflict message', async () => {
    mocks.remove.mockRejectedValue(apiError(409))
    const onOpenChange = vi.fn()
    const screen = await render(
      <DeleteEventTypeDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.click(screen.getByRole('button', { name: 'حذف النوع' }))

    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent('ارتباطه بحجوزات موجودة')
    await expect.element(screen.getByRole('alertdialog')).toBeInTheDocument()
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('keeps delete confirmation open and explains permission errors', async () => {
    mocks.remove.mockRejectedValue(apiError(403))
    const onOpenChange = vi.fn()
    const screen = await render(
      <DeleteEventTypeDialog
        eventType={eventType}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.click(screen.getByRole('button', { name: 'حذف النوع' }))

    await expect.element(screen.getByRole('alert')).toHaveTextContent('صلاحية')
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })
})
