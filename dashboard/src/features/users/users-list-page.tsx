import { useCallback, useEffect, useState } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import { isAxiosError } from 'axios'
import {
  AlertCircle,
  Eye,
  MoreHorizontal,
  Power,
  RefreshCw,
  Search,
  Shield,
  UsersRound,
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search as GlobalSearch } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { EmptyState } from '@/components/empty-state'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { useDebounce } from '@/hooks/use-debounce'
import { useAuthStore } from '@/stores/auth-store'
import { useUsersQuery } from './api/hooks'
import {
  VERIFIED_USER_ROLES,
  type ManagedUser,
  type UserRole,
} from './types'
import {
  formatUserDate,
  getUsersErrorMessage,
  isCurrentUser,
} from './users.utils'
import { UserDetailsDialog } from './components/user-details-dialog'
import { UserRoleDialog } from './components/user-role-dialog'
import { UserStatusDialog } from './components/user-status-dialog'

const route = getRouteApi('/_authenticated/users/')

const roleLabels: Record<UserRole, string> = {
  admin: 'مدير',
  user: 'مستخدم',
}

export function UsersListPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const currentUser = useAuthStore((state) => state.user)
  const page = search.page ?? 1
  const limit = search.limit ?? 20
  const [detailsUserId, setDetailsUserId] = useState<string | null>(null)
  const [statusDialog, setStatusDialog] = useState<{
    user: ManagedUser
    isActive: boolean
  } | null>(null)
  const [roleDialogUser, setRoleDialogUser] = useState<ManagedUser | null>(null)

  const usersQuery = useUsersQuery({
    page,
    limit,
    search: search.search,
    role: search.role,
    isActive: search.isActive,
  })

  const handleSearch = useCallback(
    (nextSearch: string | undefined) => {
      if (nextSearch === search.search) return

      void navigate({
        to: '.',
        search: (previous) => ({
          ...previous,
          page: 1,
          search: nextSearch,
        }),
      })
    },
    [navigate, search.search]
  )

  const responsePage = Math.max(1, usersQuery.data?.page ?? page)
  const responseLimit = Math.max(1, usersQuery.data?.limit ?? limit)
  const total = Math.max(0, usersQuery.data?.total ?? 0)
  const pageCount = Math.max(1, Math.ceil(total / responseLimit))

  useEffect(() => {
    if (!usersQuery.data) return
    const safePage = Math.min(Math.max(1, responsePage), pageCount)
    if (safePage !== page) {
      void navigate({
        to: '.',
        search: (previous) => ({ ...previous, page: safePage }),
        replace: true,
      })
    }
  }, [navigate, page, pageCount, responsePage, usersQuery.data])

  const updateSearch = (updates: {
    page?: number
    limit?: number
    role?: UserRole
    isActive?: boolean
  }) => {
    void navigate({
      to: '.',
      search: (previous) => ({
        ...previous,
        ...updates,
        page: updates.page ?? 1,
      }),
    })
  }

  const clearFilters = () => {
    void navigate({
      to: '.',
      search: { page: 1, limit },
    })
  }

  const showMutationActions = currentUser?.role === 'admin'
  const isForbidden =
    usersQuery.isError &&
    isAxiosError(usersQuery.error) &&
    usersQuery.error.response?.status === 403

  return (
    <>
      <Header>
        <GlobalSearch />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>إدارة المستخدمين</h1>
          <p className='text-muted-foreground'>
            عرض حسابات المستخدمين وأدوارهم وحالة نشاطهم.
          </p>
        </div>

        <div className='mb-4 flex flex-col gap-3 lg:flex-row lg:items-center'>
          <div className='relative w-full lg:max-w-sm'>
            <DebouncedSearchInput
              key={search.search ?? ''}
              value={search.search}
              onSearch={handleSearch}
            />
          </div>

          <Select
            value={search.role ?? 'all'}
            onValueChange={(value) => {
              const role = VERIFIED_USER_ROLES.find(
                (supportedRole) => supportedRole === value
              )
              updateSearch({ role })
            }}
          >
            <SelectTrigger aria-label='تصفية حسب الدور' className='w-full lg:w-44'>
              <SelectValue placeholder='كل الأدوار' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>كل الأدوار</SelectItem>
              {VERIFIED_USER_ROLES.map((role) => (
                <SelectItem key={role} value={role}>
                  {roleLabels[role]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={
              search.isActive === undefined
                ? 'all'
                : search.isActive
                  ? 'active'
                  : 'inactive'
            }
            onValueChange={(value) => {
              updateSearch({
                isActive:
                  value === 'active'
                    ? true
                    : value === 'inactive'
                      ? false
                      : undefined,
              })
            }}
          >
            <SelectTrigger
              aria-label='تصفية حسب حالة الحساب'
              className='w-full lg:w-48'
            >
              <SelectValue placeholder='كل الحالات' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='all'>كل الحالات</SelectItem>
              <SelectItem value='active'>نشط</SelectItem>
              <SelectItem value='inactive'>غير نشط</SelectItem>
            </SelectContent>
          </Select>

          {(search.search || search.role || search.isActive !== undefined) && (
            <Button variant='outline' onClick={clearFilters}>
              مسح عوامل التصفية
            </Button>
          )}
        </div>

        {usersQuery.isError ? (
          <EmptyState
            icon={AlertCircle}
            title={isForbidden ? 'غير مصرح بالوصول' : 'تعذر تحميل المستخدمين'}
            description={getUsersErrorMessage(usersQuery.error, 'read')}
            action={
              <Button
                variant='outline'
                onClick={() => void usersQuery.refetch()}
                disabled={usersQuery.isFetching}
              >
                <RefreshCw
                  className={`me-2 size-4 ${usersQuery.isFetching ? 'animate-spin' : ''}`}
                />
                إعادة المحاولة
              </Button>
            }
          />
        ) : (
          <div className='rounded-md border'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>الاسم الكامل</TableHead>
                  <TableHead>رقم الهاتف</TableHead>
                  <TableHead>الدور</TableHead>
                  <TableHead>حالة الحساب</TableHead>
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead className='w-16'>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usersQuery.isLoading
                  ? Array.from({ length: 5 }, (_, index) => (
                      <TableRow key={index}>
                        {Array.from({ length: 6 }, (_, cellIndex) => (
                          <TableCell key={cellIndex}>
                            <span className='block h-4 w-24 animate-pulse rounded bg-muted' />
                          </TableCell>
                        ))}
                      </TableRow>
                    ))
                  : usersQuery.data?.items.map((user) => {
                      const isSelf = isCurrentUser(user.id, currentUser?.id)
                      return (
                        <TableRow key={user.id}>
                          <TableCell className='font-medium'>
                            {user.fullName}
                          </TableCell>
                          <TableCell dir='ltr' className='text-right'>
                            {user.phone}
                          </TableCell>
                          <TableCell>
                            <Badge variant='outline'>
                              {roleLabels[user.role]} ({user.role})
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={user.isActive ? 'default' : 'secondary'}
                            >
                              {user.isActive ? 'نشط' : 'غير نشط'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {formatUserDate(user.createdAt)}
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant='ghost'
                                  size='icon'
                                  aria-label={`إجراءات ${user.fullName}`}
                                >
                                  <MoreHorizontal className='size-4' />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align='end'>
                                <DropdownMenuItem
                                  onSelect={() => setDetailsUserId(user.id)}
                                >
                                  <Eye className='me-2 size-4' />
                                  عرض التفاصيل
                                </DropdownMenuItem>
                                {showMutationActions && !isSelf && (
                                  <>
                                    <DropdownMenuItem
                                      onSelect={() =>
                                        setStatusDialog({
                                          user,
                                          isActive: !user.isActive,
                                        })
                                      }
                                    >
                                      <Power className='me-2 size-4' />
                                      {user.isActive
                                        ? 'إلغاء تفعيل الحساب'
                                        : 'تفعيل الحساب'}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                      onSelect={() => setRoleDialogUser(user)}
                                    >
                                      <Shield className='me-2 size-4' />
                                      تغيير الدور
                                    </DropdownMenuItem>
                                  </>
                                )}
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      )
                    })}
              </TableBody>
            </Table>

            {!usersQuery.isLoading && usersQuery.data?.items.length === 0 && (
              <EmptyState
                icon={UsersRound}
                title={
                  search.search || search.role || search.isActive !== undefined
                    ? 'لا توجد نتائج مطابقة'
                    : 'لا يوجد مستخدمون'
                }
                description={
                  search.search || search.role || search.isActive !== undefined
                    ? 'جرّب تغيير البحث أو عوامل التصفية.'
                    : 'لم يتم العثور على حسابات مستخدمين.'
                }
                action={
                  search.search || search.role || search.isActive !== undefined
                    ? (
                        <Button variant='outline' onClick={clearFilters}>
                          مسح عوامل التصفية
                        </Button>
                      )
                    : undefined
                }
              />
            )}
          </div>
        )}

        {usersQuery.data && (
          <div className='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-sm text-muted-foreground'>
              إجمالي المستخدمين: {usersQuery.data.total}
            </p>
            <div className='flex flex-wrap items-center gap-3'>
              <Select
                value={String(responseLimit)}
                onValueChange={(value) =>
                  updateSearch({ limit: Number(value), page: 1 })
                }
              >
                <SelectTrigger aria-label='عدد المستخدمين في الصفحة' className='w-36'>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[10, 20, 50].map((size) => (
                    <SelectItem key={size} value={String(size)}>
                      {size} لكل صفحة
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className='text-sm text-muted-foreground'>
                صفحة {responsePage} من {pageCount}
              </span>
              <Button
                variant='outline'
                size='sm'
                disabled={responsePage <= 1 || usersQuery.isFetching}
                onClick={() => updateSearch({ page: responsePage - 1 })}
              >
                السابقة
              </Button>
              <Button
                variant='outline'
                size='sm'
                disabled={responsePage >= pageCount || usersQuery.isFetching}
                onClick={() => updateSearch({ page: responsePage + 1 })}
              >
                التالية
              </Button>
            </div>
          </div>
        )}
      </Main>

      {detailsUserId && (
        <UserDetailsDialog
          userId={detailsUserId}
          open
          onOpenChange={(open) => {
            if (!open) setDetailsUserId(null)
          }}
        />
      )}
      {statusDialog && (
        <UserStatusDialog
          user={statusDialog.user}
          isActive={statusDialog.isActive}
          currentUserId={currentUser?.id}
          open
          onOpenChange={(open) => {
            if (!open) setStatusDialog(null)
          }}
        />
      )}
      {roleDialogUser && (
        <UserRoleDialog
          user={roleDialogUser}
          currentUserId={currentUser?.id}
          open
          onOpenChange={(open) => {
            if (!open) setRoleDialogUser(null)
          }}
        />
      )}
    </>
  )
}

function DebouncedSearchInput({
  value,
  onSearch,
}: {
  value?: string
  onSearch: (value: string | undefined) => void
}) {
  const [input, setInput] = useState(value ?? '')
  const debouncedInput = useDebounce(input, 350)

  useEffect(() => {
    if (debouncedInput === input) {
      onSearch(debouncedInput.trim() || undefined)
    }
  }, [debouncedInput, input, onSearch])

  return (
    <>
      <Search className='pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
      <Input
        aria-label='البحث بالاسم أو رقم الهاتف'
        placeholder='ابحث بالاسم أو رقم الهاتف...'
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className='ps-9'
      />
    </>
  )
}
