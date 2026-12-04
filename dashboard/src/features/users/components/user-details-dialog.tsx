import { AlertCircle, LoaderCircle, UserRound } from 'lucide-react'
import { isAxiosError } from 'axios'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { useUserQuery } from '../api/hooks'
import { formatUserDate, getUsersErrorMessage } from '../users.utils'

interface UserDetailsDialogProps {
  userId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const roleLabels = {
  admin: 'مدير',
  user: 'مستخدم',
} as const

export function UserDetailsDialog({
  userId,
  open,
  onOpenChange,
}: UserDetailsDialogProps) {
  const userQuery = useUserQuery(userId ?? '', open && userId !== null)
  const user = userQuery.data
  const isNotFound =
    isAxiosError(userQuery.error) && userQuery.error.response?.status === 404

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir='rtl' className='max-h-[85vh] overflow-y-auto sm:max-w-xl'>
        <DialogHeader>
          <DialogTitle>تفاصيل المستخدم</DialogTitle>
          <DialogDescription>
            البيانات المتاحة في سجل المستخدم.
          </DialogDescription>
        </DialogHeader>

        {userQuery.isLoading ? (
          <div
            className='flex min-h-40 items-center justify-center gap-2 text-sm text-muted-foreground'
            role='status'
          >
            <LoaderCircle className='size-4 animate-spin' />
            جاري تحميل بيانات المستخدم...
          </div>
        ) : userQuery.isError && isNotFound ? (
          <div
            className='flex min-h-40 flex-col items-center justify-center gap-2 text-center'
            role='status'
          >
            <UserRound className='size-8 text-muted-foreground' />
            <p className='font-medium'>لم يتم العثور على المستخدم</p>
            <p className='text-sm text-muted-foreground'>
              ربما تم حذف هذا الحساب.
            </p>
          </div>
        ) : userQuery.isError ? (
          <div
            className='flex min-h-40 flex-col items-center justify-center gap-3 text-center'
            role='alert'
          >
            <AlertCircle className='size-8 text-destructive' />
            <p className='text-sm text-muted-foreground'>
              {getUsersErrorMessage(userQuery.error, 'read')}
            </p>
            <Button
              variant='outline'
              onClick={() => void userQuery.refetch()}
              disabled={userQuery.isFetching}
            >
              {userQuery.isFetching ? 'جاري المحاولة...' : 'إعادة المحاولة'}
            </Button>
          </div>
        ) : user ? (
          <div className='space-y-5'>
            <div className='flex items-center gap-3 rounded-lg border p-4'>
              <span className='flex size-11 items-center justify-center rounded-full bg-muted'>
                <UserRound className='size-5 text-muted-foreground' />
              </span>
              <div className='min-w-0'>
                <p className='truncate font-semibold'>{user.fullName}</p>
                <p className='text-sm text-muted-foreground' dir='ltr'>
                  {user.phone}
                </p>
              </div>
            </div>

            <dl className='grid gap-4 sm:grid-cols-2'>
              <Detail label='الاسم الكامل' value={user.fullName} />
              <Detail label='رقم الهاتف' value={user.phone} dir='ltr' />
              <div className='space-y-1'>
                <dt className='text-sm text-muted-foreground'>الدور</dt>
                <dd>
                  <Badge variant='outline'>
                    {roleLabels[user.role]} ({user.role})
                  </Badge>
                </dd>
              </div>
              <div className='space-y-1'>
                <dt className='text-sm text-muted-foreground'>حالة الحساب</dt>
                <dd>
                  <Badge variant={user.isActive ? 'default' : 'secondary'}>
                    {user.isActive ? 'نشط' : 'غير نشط'}
                  </Badge>
                </dd>
              </div>
              <Detail
                label='تاريخ الإنشاء'
                value={formatUserDate(user.createdAt)}
              />
              <Detail
                label='آخر تحديث'
                value={formatUserDate(user.updatedAt)}
              />
            </dl>
          </div>
        ) : (
          <div className='flex min-h-40 items-center justify-center text-sm text-muted-foreground'>
            لم يتم العثور على المستخدم.
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function Detail({
  label,
  value,
  dir,
}: {
  label: string
  value: string
  dir?: 'ltr'
}) {
  return (
    <div className='min-w-0 space-y-1'>
      <dt className='text-sm text-muted-foreground'>{label}</dt>
      <dd className='break-words font-medium' dir={dir}>
        {value}
      </dd>
    </div>
  )
}
