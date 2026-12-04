import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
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
import { useDeleteBandMutation } from '../api/hooks'
import { getErrorMessage } from '@/lib/api'

interface DeleteBandDialogProps {
  bandId: string
  bandName: string
  open: boolean
  onOpenChange: (open: boolean) => void
  redirectAfterDelete?: boolean
}

export function DeleteBandDialog({
  bandId,
  bandName,
  open,
  onOpenChange,
  redirectAfterDelete = false,
}: DeleteBandDialogProps) {
  const navigate = useNavigate()
  const deleteMutation = useDeleteBandMutation()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    try {
      setIsDeleting(true)
      await deleteMutation.mutateAsync(bandId)
      
      toast.success('تم حذف الفرقة بنجاح')
      onOpenChange(false)
      
      if (redirectAfterDelete) {
        navigate({ to: '/bands' })
      }
    } catch (error) {
      const message = getErrorMessage(error)
      
      // Check for permission errors
      if (message.includes('403') || message.includes('صلاحي') || message.includes('permission')) {
        toast.error('ليس لديك صلاحية حذف هذه الفرقة')
      } else {
        toast.error(`فشل حذف الفرقة: ${message}`)
      }
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>هل أنت متأكد؟</AlertDialogTitle>
          <AlertDialogDescription>
            سيؤدي هذا الإجراء إلى حذف الفرقة "{bandName}" بشكل نهائي. لا يمكن التراجع عن هذا الإجراء.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>إلغاء</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault()
              handleDelete()
            }}
            disabled={isDeleting}
            className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
          >
            {isDeleting ? (
              <>
                <Loader2 className='mr-2 size-4 animate-spin' />
                جاري الحذف...
              </>
            ) : (
              'حذف'
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
