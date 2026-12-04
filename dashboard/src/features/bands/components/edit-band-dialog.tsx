import { useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { BandForm } from './band-form'
import { useUpdateBandMutation } from '../api/hooks'
import { getErrorMessage } from '@/lib/api'
import type { BandDetails, BandInput } from '../types'

interface EditBandDialogProps {
  band: BandDetails
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditBandDialog({ band, open, onOpenChange }: EditBandDialogProps) {
  const updateMutation = useUpdateBandMutation()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (values: BandInput) => {
    try {
      setIsSubmitting(true)
      
      // Parse properties if it's a string
      let properties: Record<string, unknown> | undefined
      if (values.properties && typeof values.properties === 'string') {
        try {
          properties = JSON.parse(values.properties)
        } catch {
          // Already handled in form validation
          properties = undefined
        }
      } else {
        properties = values.properties
      }

      const input: BandInput = {
        ...values,
        properties,
        // Preserve existing reference fields that weren't edited
        genreId: band.genreId,
        categoryId: band.categoryId,
      }

      await updateMutation.mutateAsync({
        bandId: band.id,
        input,
      })
      
      toast.success('تم تحديث الفرقة بنجاح')
      onOpenChange(false)
    } catch (error) {
      const message = getErrorMessage(error)
      
      // Check for permission errors
      if (message.includes('403') || message.includes('صلاحي') || message.includes('permission')) {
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
      <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>تعديل الفرقة</DialogTitle>
        </DialogHeader>
        <BandForm 
          defaultValues={band} 
          onSubmit={handleSubmit} 
          isSubmitting={isSubmitting} 
        />
      </DialogContent>
    </Dialog>
  )
}
