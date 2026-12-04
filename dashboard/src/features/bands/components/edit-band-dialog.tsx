import { useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { useBandQuery, useUpdateBandMutation } from '../api/hooks'
import type { BandInput } from '../types'
import { BandForm, type BandFormChanges } from './band-form'
import { buildBandUpdateInput } from './band-update'

interface EditBandDialogProps {
  bandId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditBandDialog({
  bandId,
  open,
  onOpenChange,
}: EditBandDialogProps) {
  const bandQuery = useBandQuery(bandId, open)
  const updateMutation = useUpdateBandMutation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const band = bandQuery.data

  const handleSubmit = async (values: BandInput, changes: BandFormChanges) => {
    if (!band) return

    try {
      setIsSubmitting(true)
      const input = buildBandUpdateInput(band, values, changes)

      await updateMutation.mutateAsync({ bandId: band.id, input })

      toast.success('تم تحديث الفرقة بنجاح')
      onOpenChange(false)
    } catch (error) {
      const message = getErrorMessage(error)

      if (
        message.includes('403') ||
        message.includes('صلاحي') ||
        message.includes('permission')
      ) {
        toast.error('ليس لديك صلاحية تعديل هذه الفرقة')
      } else {
        toast.error(`فشل تحديث الفرقة: ${message}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-h-[90vh] max-w-4xl overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>تعديل الفرقة</DialogTitle>
        </DialogHeader>
        {bandQuery.isLoading && (
          <div className='space-y-4'>
            <Skeleton className='h-10 w-full' />
            <Skeleton className='h-32 w-full' />
            <Skeleton className='h-64 w-full' />
          </div>
        )}
        {bandQuery.isError && !band && (
          <div className='space-y-4'>
            <div className='flex items-center gap-2 text-destructive'>
              <AlertCircle className='size-4' />
              <p>{getErrorMessage(bandQuery.error)}</p>
            </div>
            <Button
              type='button'
              variant='outline'
              onClick={() => bandQuery.refetch()}
            >
              إعادة المحاولة
            </Button>
          </div>
        )}
        {band && (
          <BandForm
            key={band.id}
            defaultValues={band}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
