import { useNavigate } from '@tanstack/react-router'
import { useLogoutMutation } from '@/features/auth/hooks'
import { ConfirmDialog } from '@/components/confirm-dialog'

interface SignOutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SignOutDialog({ open, onOpenChange }: SignOutDialogProps) {
  const navigate = useNavigate()
  const logoutMutation = useLogoutMutation()

  const handleSignOut = async () => {
    await logoutMutation.mutateAsync()
    navigate({ to: '/sign-in', replace: true })
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title='تسجيل الخروج'
      desc='هل أنت متأكد أنك تريد تسجيل الخروج؟'
      confirmText='تسجيل الخروج'
      destructive
      handleConfirm={handleSignOut}
      className='sm:max-w-sm'
    />
  )
}
