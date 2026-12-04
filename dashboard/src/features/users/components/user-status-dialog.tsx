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
import { useUpdateUserStatusMutation } from '../api/hooks'
import type { ManagedUser } from '../types'
import { getUsersErrorMessage, isCurrentUser } from '../users.utils'
import { toast } from 'sonner'

interface UserStatusDialogProps {
  user: ManagedUser
  isActive: boolean
  currentUserId?: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function UserStatusDialog({
  user,
  isActive,
  currentUserId,
  open,
  onOpenChange,
}: UserStatusDialogProps) {
  const [mutationError, setMutationError] = useState<string | null>(null)
  const mutation = useUpdateUserStatusMutation()
  const isSelf = isCurrentUser(user.id, currentUserId)

  const handleOpenChange = (nextOpen: boolean) => {
    if (!mutation.isPending) onOpenChange(nextOpen)
  }

  const handleConfirm = async () => {
    if (isSelf || mutation.isPending) return
    setMutationError(null)

    try {
      await mutation.mutateAsync({ userId: user.id, isActive })
      toast.success(
        isActive
          ? 'تم تفعيل حساب المستخدم بنجاح'
          : 'تم إلغاء تفعيل حساب المستخدم بنجاح'
      )
      onOpenChange(false)
    } catch (error) {
      const message = getUsersErrorMessage(error, 'update')
      setMutationError(message)
    }
  }

  const resultLabel = isActive ? 'نشط' : 'غير نشط'
  const actionLabel = isActive ? 'تفعيل' : 'إلغاء تفعيل'

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent dir='rtl'>
        <AlertDialogHeader>
          <AlertDialogTitle>تأكيد {actionLabel} الحساب</AlertDialogTitle>
          <AlertDialogDescription>
            سيتم تغيير حالة حساب <strong>{user.fullName}</strong> إلى{' '}
            <strong>{resultLabel}</strong>. هل تريد المتابعة؟
          </AlertDialogDescription>
        </AlertDialogHeader>
        {isSelf && (
          <p className='text-sm text-destructive' role='alert'>
            لا يمكنك تغيير حالة حسابك الحالي.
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
            disabled={mutation.isPending || isSelf}
            onClick={(event) => {
              event.preventDefault()
              void handleConfirm()
            }}
          >
            {mutation.isPending ? 'جاري التحديث...' : `نعم، ${actionLabel}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
