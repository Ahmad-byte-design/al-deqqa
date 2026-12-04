import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { BandForm } from './band-form'
import { useCreateBandMutation } from '../api/hooks'
import { getErrorMessage } from '@/lib/api'
import type { BandInput } from '../types'

interface CreateBandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateBandDialog({ open, onOpenChange }: CreateBandDialogProps) {
  const navigate = useNavigate()
  const createMutation = useCreateBandMutation()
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
      }

      const result = await createMutation.mutateAsync(input)
      
      toast.success('تم إنشاء الفرقة بنجاح')
      onOpenChange(false)
      
      // Navigate to the created band's details page
      navigate({
        to: '/bands/$bandId',
        params: { bandId: result.id },
      })
    } catch (error) {
      const message = getErrorMessage(error)
      
      // Check for permission errors
      if (message.includes('403') || message.includes('صلاحي') || message.includes('permission')) {
        toast.error('ليس لديك صلاحية إنشاء فرقة جديدة')
      } else {
        toast.error(`فشل إنشاء الفرقة: ${message}`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle>إضافة فرقة جديدة</DialogTitle>
        </DialogHeader>
        <BandForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </DialogContent>
    </Dialog>
  )
}
