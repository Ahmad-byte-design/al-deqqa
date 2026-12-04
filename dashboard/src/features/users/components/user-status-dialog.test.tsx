import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import type { ManagedUser } from '../types'
import { UserStatusDialog } from './user-status-dialog'

const mocks = vi.hoisted(() => ({
  updateStatus: vi.fn(),
}))

vi.mock('../api/hooks', () => ({
  useUpdateUserStatusMutation: () => ({
    mutateAsync: mocks.updateStatus,
    isPending: false,
  }),
}))

vi.mock('sonner', () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}))

const user: ManagedUser = {
  id: 'user-2',
  fullName: 'Layla Hassan',
  phone: '0500000000',
  role: 'user',
  isActive: true,
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-02T00:00:00.000Z',
}

describe('UserStatusDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('keeps the confirmation open after a failed status update', async () => {
    mocks.updateStatus.mockRejectedValue(new Error('Update failed'))
    const onOpenChange = vi.fn()
    const screen = await render(
      <UserStatusDialog
        user={user}
        isActive={false}
        open
        onOpenChange={onOpenChange}
      />
    )

    await userEvent.click(screen.getByRole('button', { name: 'نعم، إلغاء تفعيل' }))

    await expect.element(screen.getByRole('alertdialog')).toBeInTheDocument()
    await expect.element(screen.getByRole('alert')).toHaveTextContent('Update failed')
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
  })

  it('prevents a known current administrator from deactivating themself', async () => {
    const screen = await render(
      <UserStatusDialog
        user={{ ...user, id: 'admin-1', role: 'admin' }}
        isActive={false}
        currentUserId='admin-1'
        open
        onOpenChange={vi.fn()}
      />
    )

    await expect
      .element(screen.getByRole('button', { name: 'نعم، إلغاء تفعيل' }))
      .toBeDisabled()
    expect(mocks.updateStatus).not.toHaveBeenCalled()
  })
})
