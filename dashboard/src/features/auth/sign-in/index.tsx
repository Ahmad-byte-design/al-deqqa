import { useSearch } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AuthLayout } from '../auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export function SignIn() {
  const { redirect } = useSearch({ from: '/(auth)/sign-in' })

  return (
    <AuthLayout>
      <Card className='w-full gap-6 rounded-2xl border-border/70 bg-card py-7 shadow-lg shadow-foreground/5'>
        <CardHeader className='gap-2 px-6 sm:px-8'>
          <CardTitle className='text-xl tracking-tight'>تسجيل الدخول</CardTitle>
          <CardDescription>
            أدخل رقم هاتفك وكلمة المرور للوصول إلى لوحة التحكم
          </CardDescription>
        </CardHeader>
        <CardContent className='px-6 sm:px-8'>
          <UserAuthForm redirectTo={redirect} />
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
