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
import { useUpdateBookingStatusMutation } from '../api/hooks'
import type { BookingStatus } from '../types'

interface UpdateStatusDialogProps {
  bookingId: string
  currentStatus: BookingStatus
  newStatus: 'confirmed' | 'rejected' | 'completed'
  open: boolean
  onOpenChange: (open: boolean) => void
}

const statusLabels: Record<string, string> = {
  confirmed: 'تأكيد',
  rejected: 'رفض',
  completed: 'إكمال',
}

const statusDescriptions: Record<string, string> = {
  confirmed: 'سيتم إشعار العميل بتأكيد الحجز.',
  rejected: 'سيتم إشعار العميل برفض الحجز.',
  completed: 'سيتم وضع علامة على الحجز كمكتمل.',
}

export function UpdateStatusDialog({
  bookingId,
  newStatus,
  open,
  onOpenChange,
}: UpdateStatusDialogProps) {
  const updateMutation = useUpdateBookingStatusMutation()

  const handleConfirm = async () => {
    await updateMutation.mutateAsync({ bookingId, status: newStatus })
    onOpenChange(false)
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {statusLabels[newStatus]} الحجز؟
          </AlertDialogTitle>
          <AlertDialogDescription>
            {statusDescriptions[newStatus]}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={updateMutation.isPending}>
            إلغاء
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={updateMutation.isPending}
          >
            {updateMutation.isPending
              ? 'جاري التحديث...'
              : `نعم، ${statusLabels[newStatus]}`}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
