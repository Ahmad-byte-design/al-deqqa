import { useState } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useUpdateUserRoleMutation } from '../api/hooks'
import {
  VERIFIED_USER_ROLES,
  type ManagedUser,
  type UserRole,
} from '../types'
import { getUsersErrorMessage, isCurrentUser } from '../users.utils'
import { toast } from 'sonner'

interface UserRoleDialogProps {
  user: ManagedUser
  currentUserId?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

const roleLabels: Record<UserRole, string> = {
  admin: 'مدير',
  user: 'مستخدم',
}

export function UserRoleDialog({
  user,
  currentUserId,
  open,
  onOpenChange,
}: UserRoleDialogProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(user.role)
  const [mutationError, setMutationError] = useState<string | null>(null)
  const mutation = useUpdateUserRoleMutation()
  const isSelf = isCurrentUser(user.id, currentUserId)

  const handleOpenChange = (nextOpen: boolean) => {
    if (!mutation.isPending) onOpenChange(nextOpen)
  }

  const handleConfirm = async () => {
    if (isSelf || selectedRole === user.role || mutation.isPending) return
    setMutationError(null)

    try {
      await mutation.mutateAsync({ userId: user.id, role: selectedRole })
      toast.success('تم تغيير دور المستخدم بنجاح')
      onOpenChange(false)
    } catch (error) {
      const message = getUsersErrorMessage(error, 'update')
      setMutationError(message)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent dir='rtl'>
        <AlertDialogHeader>
          <AlertDialogTitle>تغيير دور المستخدم</AlertDialogTitle>
          <AlertDialogDescription>
            تغيير دور <strong>{user.fullName}</strong> من{' '}
            <strong>{roleLabels[user.role]} ({user.role})</strong> إلى{' '}
            <strong>{roleLabels[selectedRole]} ({selectedRole})</strong>.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className='space-y-2'>
          <label className='text-sm font-medium' htmlFor='user-role-select'>
            الدور الجديد
          </label>
          <Select
            value={selectedRole}
            onValueChange={(value) => {
              const role = VERIFIED_USER_ROLES.find(
                (supportedRole) => supportedRole === value
              )
              if (role) {
                setSelectedRole(role)
                setMutationError(null)
              }
            }}
            disabled={mutation.isPending || isSelf}
          >
            <SelectTrigger id='user-role-select' className='w-full'>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {VERIFIED_USER_ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {roleLabels[role]} ({role})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isSelf && (
          <p className='text-sm text-destructive' role='alert'>
            لا يمكنك تغيير دور حسابك الحالي.
          </p>
        )}
        {mutationError && (
          <p className='text-sm text-destructive' role='alert'>
            {mutationError}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={mutation.isPending}>
            إلغاء
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={
              mutation.isPending || isSelf || selectedRole === user.role
            }
            onClick={(event) => {
              event.preventDefault()
              void handleConfirm()
            }}
          >
            {mutation.isPending ? 'جاري التحديث...' : 'تأكيد تغيير الدور'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
