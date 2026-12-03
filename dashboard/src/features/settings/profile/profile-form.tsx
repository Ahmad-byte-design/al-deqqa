import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { useMeQuery } from '@/features/auth/hooks/use-me-query'
import { useUpdateProfileMutation } from '@/features/auth/hooks/use-update-profile-mutation'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'

const profileFormSchema = z.object({
  fullName: z
    .string({ required_error: 'الاسم الكامل مطلوب' })
    .min(1, 'الاسم الكامل مطلوب')
    .max(150, 'الاسم الكامل يجب ألا يتجاوز 150 حرفاً'),
  phone: z
    .string()
    .max(30, 'رقم الهاتف يجب ألا يتجاوز 30 حرفاً')
    .optional()
    .or(z.literal('')),
  email: z.string().email(),
})

type ProfileFormValues = z.infer<typeof profileFormSchema>

export function ProfileForm() {
  const { data: user, isLoading } = useMeQuery()
  const updateProfile = useUpdateProfileMutation()

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    values: user
      ? {
          fullName: user.fullName,
          phone: user.phone || '',
          email: user.email,
        }
      : undefined,
  })

  function onSubmit(data: ProfileFormValues) {
    updateProfile.mutate(
      {
        fullName: data.fullName,
        phone: data.phone || undefined,
      },
      {
        onSuccess: () => {
          toast.success('تم حفظ التغييرات')
        },
      }
    )
  }

  if (isLoading) {
    return (
      <div className='space-y-6'>
        <div className='space-y-2'>
          <Skeleton className='h-4 w-24' />
          <Skeleton className='h-10 w-full' />
        </div>
        <div className='space-y-2'>
          <Skeleton className='h-4 w-24' />
          <Skeleton className='h-10 w-full' />
        </div>
        <div className='space-y-2'>
          <Skeleton className='h-4 w-24' />
          <Skeleton className='h-10 w-full' />
        </div>
        <Skeleton className='h-10 w-32' />
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <FormField
          control={form.control}
          name='fullName'
          render={({ field }) => (
            <FormItem>
              <FormLabel>الاسم الكامل</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='phone'
          render={({ field }) => (
            <FormItem>
              <FormLabel>رقم الهاتف (اختياري)</FormLabel>
              <FormControl>
                <Input {...field} dir='ltr' />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>البريد الإلكتروني</FormLabel>
              <FormControl>
                <Input {...field} disabled dir='ltr' />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type='submit' disabled={updateProfile.isPending}>
          حفظ التغييرات
        </Button>
      </form>
    </Form>
  )
}
