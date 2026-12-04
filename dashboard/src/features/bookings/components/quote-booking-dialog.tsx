import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { DollarSign } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useQuoteBookingMutation } from '../api/hooks'

// Validation schema matching backend DTO
// Backend accepts: /^\d{1,10}(\.\d{1,2})?$/
const quoteSchema = z
  .object({
    totalPrice: z
      .string()
      .min(1, 'السعر الإجمالي مطلوب')
      .regex(
        /^\d{1,10}(\.\d{1,2})?$/,
        'يجب أن يكون السعر رقماً صحيحاً (بحد أقصى 10 أرقام و منزلتين عشريتين)'
      )
      .refine((val) => {
        const num = parseFloat(val)
        return num > 0
      }, 'السعر يجب أن يكون أكبر من صفر'),
    depositAmount: z
      .string()
      .min(1, 'المبلغ المقدم مطلوب')
      .regex(
        /^\d{1,10}(\.\d{1,2})?$/,
        'يجب أن يكون المبلغ رقماً صحيحاً (بحد أقصى 10 أرقام و منزلتين عشريتين)'
      )
      .refine((val) => {
        const num = parseFloat(val)
        return num >= 0
      }, 'المبلغ المقدم يجب أن يكون صفر أو أكبر'),
  })
  .refine(
    (data) => {
      // Convert to minor units (cents) to avoid floating-point precision issues
      // Parse as integers by multiplying by 100
      const totalCents = Math.round(parseFloat(data.totalPrice) * 100)
      const depositCents = Math.round(parseFloat(data.depositAmount) * 100)
      
      return depositCents <= totalCents
    },
    {
      message: 'المبلغ المقدم يجب أن يكون أقل من أو يساوي السعر الإجمالي',
      path: ['depositAmount'],
    }
  )

type QuoteFormValues = z.infer<typeof quoteSchema>

interface QuoteBookingDialogProps {
  bookingId: string
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function QuoteBookingDialog({
  bookingId,
  open,
  onOpenChange,
}: QuoteBookingDialogProps) {
  const quoteMutation = useQuoteBookingMutation()

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      totalPrice: '',
      depositAmount: '',
    },
  })

  const onSubmit = async (values: QuoteFormValues) => {
    try {
      await quoteMutation.mutateAsync({
        bookingId,
        totalPrice: values.totalPrice,
        depositAmount: values.depositAmount,
      })
      // Only close and reset on success
      form.reset()
      onOpenChange(false)
    } catch {
      // Error is already handled by the mutation hook with toast
      // Keep dialog open so user can retry
    }
  }

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen && !quoteMutation.isPending) {
      form.reset()
    }
    onOpenChange(newOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>تقديم عرض سعر للحجز المخصص</DialogTitle>
          <DialogDescription>
            قم بإدخال السعر الإجمالي والمبلغ المقدم للحجز.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <FormField
              control={form.control}
              name='totalPrice'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>السعر الإجمالي (ر.س)</FormLabel>
                  <FormControl>
                    <div className='relative'>
                      <DollarSign className='absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
                      <Input
                        {...field}
                        type='text'
                        inputMode='decimal'
                        placeholder='1500.00'
                        className='pr-10'
                        disabled={quoteMutation.isPending}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='depositAmount'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>المبلغ المقدم (ر.س)</FormLabel>
                  <FormControl>
                    <div className='relative'>
                      <DollarSign className='absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
                      <Input
                        {...field}
                        type='text'
                        inputMode='decimal'
                        placeholder='450.00'
                        className='pr-10'
                        disabled={quoteMutation.isPending}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button
                type='button'
                variant='outline'
                onClick={() => handleOpenChange(false)}
                disabled={quoteMutation.isPending}
              >
                إلغاء
              </Button>
              <Button type='submit' disabled={quoteMutation.isPending}>
                {quoteMutation.isPending ? 'جاري الإرسال...' : 'إرسال العرض'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
