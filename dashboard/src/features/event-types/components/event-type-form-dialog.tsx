import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { LoaderCircle } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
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
import {
  useCreateEventTypeMutation,
  useUpdateEventTypeMutation,
} from '../api/hooks'
import { getEventTypeErrorMessage } from '../event-types.utils'
import {
  eventTypeFormSchema,
  type EventType,
  type EventTypeFormValues,
} from '../types'

interface EventTypeFormDialogProps {
  eventType?: EventType
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EventTypeFormDialog({
  eventType,
  open,
  onOpenChange,
}: EventTypeFormDialogProps) {
  const [mutationError, setMutationError] = useState<string | null>(null)
  const createMutation = useCreateEventTypeMutation()
  const updateMutation = useUpdateEventTypeMutation()
  const mutation = eventType ? updateMutation : createMutation
  const form = useForm<EventTypeFormValues>({
    resolver: zodResolver(eventTypeFormSchema),
    defaultValues: { name: eventType?.name ?? '' },
  })

  const handleOpenChange = (nextOpen: boolean) => {
    if (!mutation.isPending) onOpenChange(nextOpen)
  }

  const handleSubmit = async ({ name }: EventTypeFormValues) => {
    setMutationError(null)
    if (eventType && name === eventType.name) {
      onOpenChange(false)
      return
    }

    try {
      if (eventType) {
        await updateMutation.mutateAsync({ eventTypeId: eventType.id, name })
        toast.success('تم تحديث نوع المناسبة بنجاح')
      } else {
        await createMutation.mutateAsync(name)
        toast.success('تم إنشاء نوع المناسبة بنجاح')
      }
      onOpenChange(false)
    } catch (error) {
      setMutationError(getEventTypeErrorMessage(error, 'save'))
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent dir='rtl' className='sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle>
            {eventType ? 'تعديل نوع المناسبة' : 'إضافة نوع مناسبة'}
          </DialogTitle>
          <DialogDescription>
            {eventType
              ? 'حدّث اسم نوع المناسبة.'
              : 'أدخل اسم نوع المناسبة الجديد.'}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className='space-y-5'
          >
            <FormField
              control={form.control}
              name='name'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>اسم المناسبة</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      maxLength={100}
                      autoComplete='off'
                      placeholder='مثال: زفاف'
                      disabled={mutation.isPending}
                    />
                  </FormControl>
                  <FormMessage />
                  <p className='text-xs text-muted-foreground'>
                    {field.value.length}/100
                  </p>
                </FormItem>
              )}
            />

            {mutationError && (
              <p className='text-sm text-destructive' role='alert'>
                {mutationError}
              </p>
            )}

            <DialogFooter>
              <Button
                type='button'
                variant='outline'
                onClick={() => handleOpenChange(false)}
                disabled={mutation.isPending}
              >
                إلغاء
              </Button>
              <Button type='submit' disabled={mutation.isPending}>
                {mutation.isPending && (
                  <LoaderCircle className='size-4 animate-spin' />
                )}
                {mutation.isPending
                  ? 'جاري الحفظ...'
                  : eventType
                    ? 'حفظ التعديلات'
                    : 'إنشاء النوع'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
