import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearch } from '@tanstack/react-router'
import { Loader2, LogIn } from 'lucide-react'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api'
import { sanitizeRedirect } from '@/lib/sanitize-redirect'
import { cn } from '@/lib/utils'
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
import { PasswordInput } from '@/components/password-input'
import { useLoginMutation } from '@/features/auth/hooks'

const formSchema = z.object({
  phone: z
    .string()
    .min(1, 'الرجاء إدخال رقم الهاتف')
    .max(30, 'رقم الهاتف يجب ألا يتجاوز 30 حرفاً'),
  password: z.string().min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل'),
})

interface UserAuthFormProps extends React.HTMLAttributes<HTMLFormElement> {
  redirectTo?: string
}

export function UserAuthForm({
  className,
  redirectTo,
  ...props
}: UserAuthFormProps) {
  const navigate = useNavigate()
  const search = useSearch({ from: '/(auth)/sign-in' })
  const loginMutation = useLoginMutation()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      phone: '',
      password: '',
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      await loginMutation.mutateAsync(data)

      // Navigate to redirect or home
      // Priority: explicit prop > router search param > default home
      const targetRedirect = redirectTo ?? search.redirect
      const redirectPath = sanitizeRedirect(targetRedirect)
      navigate({ to: redirectPath })
    } catch (error) {
      const message = getErrorMessage(error)
      toast.error(message)
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn('grid gap-5', className)}
        {...props}
      >
        <FormField
          control={form.control}
          name='phone'
          render={({ field }) => (
            <FormItem>
              <FormLabel>رقم الهاتف</FormLabel>
              <FormControl>
                <Input
                  type='tel'
                  dir='ltr'
                  inputMode='tel'
                  autoComplete='tel'
                  placeholder='0501234567'
                  className='h-12 rounded-lg'
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='password'
          render={({ field }) => (
            <FormItem>
              <FormLabel>كلمة المرور</FormLabel>
              <FormControl>
                <PasswordInput
                  placeholder='••••••••'
                  autoComplete='current-password'
                  className='[&_input]:h-12 [&_input]:rounded-lg [&_input]:pe-14'
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className='mt-1 h-12 w-full rounded-lg font-semibold'
          disabled={loginMutation.isPending}
          type='submit'
        >
          {loginMutation.isPending ? (
            <Loader2 className='animate-spin' />
          ) : (
            <LogIn />
          )}
          تسجيل الدخول
        </Button>
      </form>
    </Form>
  )
}
