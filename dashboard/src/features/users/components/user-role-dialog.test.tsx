import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-react'
import { userEvent } from 'vitest/browser'
import type { ManagedUser } from '../types'
import { UserRoleDialog } from './user-role-dialog'

const mocks = vi.hoisted(() => ({
  updateRole: vi.fn(),
}))

vi.mock('../api/hooks', () => ({
  useUpdateUserRoleMutation: () => ({
    mutateAsync: mocks.updateRole,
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
  role: 'admin',
  isActive: true,
  createdAt: '2025-01-01T00:00:00.000Z',
  updatedAt: '2025-01-02T00:00:00.000Z',
}

describe('UserRoleDialog', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('keeps the confirmation open after a failed role update', async () => {
    mocks.updateRole.mockRejectedValue(new Error('Role validation failed'))
    const onOpenChange = vi.fn()
    const screen = await render(
      <UserRoleDialog user={user} open onOpenChange={onOpenChange} />
    )

    await userEvent.click(screen.getByRole('combobox', { name: 'الدور الجديد' }))
    await userEvent.click(screen.getByRole('option', { name: 'مستخدم (user)' }))
    await userEvent.click(
      screen.getByRole('button', { name: 'تأكيد تغيير الدور' })
    )

    await expect.element(screen.getByRole('alertdialog')).toBeInTheDocument()
    await expect
      .element(screen.getByRole('alert'))
      .toHaveTextContent('Role validation failed')
    expect(onOpenChange).not.toHaveBeenCalledWith(false)
    expect(mocks.updateRole).toHaveBeenCalledWith({
      userId: 'user-2',
      role: 'user',
    })
  })

  it('prevents a known current administrator from changing their own role', async () => {
    const screen = await render(
      <UserRoleDialog
        user={{ ...user, id: 'admin-1' }}
        currentUserId='admin-1'
        open
        onOpenChange={vi.fn()}
      />
    )

    await expect
      .element(screen.getByRole('button', { name: 'تأكيد تغيير الدور' }))
      .toBeDisabled()
    expect(mocks.updateRole).not.toHaveBeenCalled()
  })
})
