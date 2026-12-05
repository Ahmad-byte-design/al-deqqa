import { useState } from 'react'
import { LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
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
import { useDeleteEventTypeMutation } from '../api/hooks'
import { getEventTypeErrorMessage } from '../event-types.utils'
import type { EventType } from '../types'

interface DeleteEventTypeDialogProps {
  eventType: EventType
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DeleteEventTypeDialog({
  eventType,
  open,
  onOpenChange,
}: DeleteEventTypeDialogProps) {
  const [mutationError, setMutationError] = useState<string | null>(null)
  const deleteMutation = useDeleteEventTypeMutation()

  const handleOpenChange = (nextOpen: boolean) => {
    if (!deleteMutation.isPending) onOpenChange(nextOpen)
  }

  const handleDelete = async () => {
    setMutationError(null)
    try {
      await deleteMutation.mutateAsync(eventType.id)
      toast.success('تم حذف نوع المناسبة بنجاح')
      onOpenChange(false)
    } catch (error) {
      setMutationError(getEventTypeErrorMessage(error, 'delete'))
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent dir='rtl'>
        <AlertDialogHeader>
          <AlertDialogTitle>حذف نوع المناسبة؟</AlertDialogTitle>
          <AlertDialogDescription>
            سيتم حذف نوع المناسبة <strong>{eventType.name}</strong>. لا يمكن حذف
            النوع إذا كان مرتبطاً بحجوزات موجودة.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {mutationError && (
          <p className='text-sm text-destructive' role='alert'>
            {mutationError}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>
            إلغاء
          </AlertDialogCancel>
          <AlertDialogAction
            className='text-destructive-foreground bg-destructive hover:bg-destructive/90'
            disabled={deleteMutation.isPending}
            onClick={(event) => {
              event.preventDefault()
              void handleDelete()
            }}
          >
            {deleteMutation.isPending && (
              <LoaderCircle className='size-4 animate-spin' />
            )}
            {deleteMutation.isPending ? 'جاري الحذف...' : 'حذف النوع'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
