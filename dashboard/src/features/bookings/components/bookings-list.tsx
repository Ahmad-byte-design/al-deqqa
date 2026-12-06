import { useMemo, useState, useCallback, useEffect } from 'react'
import { getRouteApi } from '@tanstack/react-router'
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import {
  MoreHorizontal,
  AlertCircle,
  SearchX,
  Copy,
  CheckCircle,
  XCircle,
  CheckCheck,
  FileText,
} from 'lucide-react'
import { format } from 'date-fns'
import { ar } from 'date-fns/locale'
import { useBookingsQuery } from '../api/hooks'
import { getErrorMessage } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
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
  DropdownMenuSeparator,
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
import { EmptyState } from '@/components/empty-state'
import { QuoteBookingDialog } from './quote-booking-dialog'
import { UpdateStatusDialog } from './update-status-dialog'
import { toast } from 'sonner'
import type { Booking, BookingStatus, BookingType } from '../types'

const route = getRouteApi('/_authenticated/bookings/')

const statusLabels: Record<BookingStatus, string> = {
  pending: 'قيد الانتظار',
  awaiting_deposit: 'بانتظار الدفعة',
  confirmed: 'مؤكد',
  rejected: 'مرفوض',
  cancelled: 'ملغي',
  completed: 'مكتمل',
}

const statusVariants: Record<
  BookingStatus,
  'default' | 'secondary' | 'destructive' | 'outline'
> = {
  pending: 'secondary',
  awaiting_deposit: 'secondary',
  confirmed: 'default',
  rejected: 'destructive',
  cancelled: 'destructive',
  completed: 'outline',
}

const bookingTypeLabels: Record<BookingType, string> = {
  package: 'باقة',
  custom: 'مخصص',
}

export function BookingsList() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const {
    page = 1,
    limit = 20,
    status,
    bandId,
    userId,
    fromDate,
    toDate,
  } = search

  // Local state for filters
  const [bandIdInput, setBandIdInput] = useState(bandId || '')
  const [userIdInput, setUserIdInput] = useState(userId || '')
  const [fromDateInput, setFromDateInput] = useState(fromDate || '')
  const [toDateInput, setToDateInput] = useState(toDate || '')

  // Sync filter inputs with URL when navigation changes
  useEffect(() => {
    setBandIdInput(bandId || '')
    setUserIdInput(userId || '')
    setFromDateInput(fromDate || '')
    setToDateInput(toDate || '')
  }, [bandId, userId, fromDate, toDate])

  // Dialog states
  const [quoteDialog, setQuoteDialog] = useState<{
    open: boolean
    bookingId: string
  }>({ open: false, bookingId: '' })

  const [statusDialog, setStatusDialog] = useState<{
    open: boolean
    bookingId: string
    newStatus: 'awaiting_deposit' | 'rejected' | 'completed'
  } | null>(null)

  // Fetch data
  const bookingsQuery = useBookingsQuery({
    page,
    limit,
    status: status as BookingStatus,
    bandId,
    userId,
    fromDate,
    toDate,
  })

  const updateFilter = useCallback(
    (key: string, value: string | undefined) => {
      navigate({
        to: '.',
        search: (prev) => ({ ...prev, [key]: value, page: 1 }),
      })
    },
    [navigate]
  )

  const updatePagination = useCallback(
    (newPage: number) => {
      navigate({
        to: '.',
        search: (prev) => ({ ...prev, page: newPage }),
      })
    },
    [navigate]
  )

  const clearFilters = useCallback(() => {
    setBandIdInput('')
    setUserIdInput('')
    setFromDateInput('')
    setToDateInput('')
    navigate({
      to: '.',
      search: { page: 1, limit },
    })
  }, [navigate, limit])

  // Validate and update date filter
  const updateDateFilter = useCallback(
    (dateType: 'fromDate' | 'toDate', value: string) => {
      const newFromDate = dateType === 'fromDate' ? value : fromDateInput
      const newToDate = dateType === 'toDate' ? value : toDateInput

      // If both dates are set, validate the range
      if (newFromDate && newToDate && newFromDate > newToDate) {
        // Don't update URL - keep invalid dates local only
        return
      }

      // Valid range or one date cleared - update URL
      updateFilter(dateType, value || undefined)
    },
    [fromDateInput, toDateInput, updateFilter]
  )

  const copyToClipboard = async (text: string, label: string) => {
    // Check if Clipboard API is available
    if (!navigator.clipboard) {
      toast.error('النسخ غير مدعوم في هذا المتصفح')
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      toast.success(`تم نسخ ${label}`)
    } catch {
      toast.error('فشل نسخ النص')
    }
  }

  // Check if a custom booking has a valid quote
  // LIMITATION: The backend list endpoint doesn't provide an explicit "hasQuote" flag.
  // We infer quote existence from totalPrice > 0 and depositAmount >= 0.
  // This assumes:
  // - New custom bookings are created with totalPrice=0 and depositAmount=0
  // - After quoting, backend sets both values to the quoted amounts
  // If the backend behavior differs, this check may produce false positives/negatives.
  const hasValidQuote = (booking: Booking): boolean => {
    // For safety, only allow confirmation if totalPrice is explicitly set
    return booking.totalPrice > 0 && booking.depositAmount >= 0
  }

  // Determine available actions for a booking
  const getAvailableActions = useCallback((booking: Booking) => {
    const actions: Array<{
      label: string
      action: () => void
      icon: React.ElementType
    }> = []

    // Quote action (only for pending custom bookings)
    if (booking.status === 'pending' && booking.bookingType === 'custom') {
      actions.push({
        label: 'تقديم عرض سعر',
        action: () => setQuoteDialog({ open: true, bookingId: booking.id }),
        icon: FileText,
      })
    }

    // Status actions based on current status and booking type
    if (booking.status === 'pending') {
      // Package bookings can move to awaiting deposit immediately
      // Custom bookings need a quote before requesting deposit
      const canRequestDeposit =
        booking.bookingType === 'package' ||
        (booking.bookingType === 'custom' && hasValidQuote(booking))

      if (canRequestDeposit) {
        actions.push({
          label: 'طلب الدفعة',
          action: () =>
            setStatusDialog({
              open: true,
              bookingId: booking.id,
              newStatus: 'awaiting_deposit',
            }),
          icon: CheckCircle,
        })
      }

      actions.push({
        label: 'رفض الحجز',
        action: () =>
          setStatusDialog({
            open: true,
            bookingId: booking.id,
            newStatus: 'rejected',
          }),
        icon: XCircle,
      })
    }

    if (booking.status === 'confirmed') {
      actions.push({
        label: 'إكمال الحجز',
        action: () =>
          setStatusDialog({
            open: true,
            bookingId: booking.id,
            newStatus: 'completed',
          }),
        icon: CheckCheck,
      })
    }

    return actions
  }, [])

  const columns = useMemo<ColumnDef<Booking>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'رقم الحجز',
        cell: ({ row }) => {
          const shortId = row.original.id.slice(0, 8)
          return (
            <Button
              variant='ghost'
              size='sm'
              className='h-auto p-1 font-mono text-xs'
              onClick={(e) => {
                e.stopPropagation()
                copyToClipboard(row.original.id, 'رقم الحجز')
              }}
            >
              {shortId}
              <Copy className='mr-1 size-3' />
            </Button>
          )
        },
      },
      {
        accessorKey: 'eventDate',
        header: 'تاريخ الحدث',
        cell: ({ row }) =>
          format(new Date(row.original.eventDate), 'PP', { locale: ar }),
      },
      {
        accessorKey: 'time',
        header: 'الوقت',
        cell: ({ row }) =>
          `${row.original.startTime} - ${row.original.endTime}`,
      },
      {
        accessorKey: 'bookingType',
        header: 'النوع',
        cell: ({ row }) => (
          <Badge variant='outline'>
            {bookingTypeLabels[row.original.bookingType]}
          </Badge>
        ),
      },
      {
        accessorKey: 'userId',
        header: 'معرف العميل',
        cell: ({ row }) => {
          const shortId = row.original.userId.slice(0, 8)
          return (
            <Button
              variant='ghost'
              size='sm'
              className='h-auto p-1 font-mono text-xs'
              onClick={(e) => {
                e.stopPropagation()
                copyToClipboard(row.original.userId, 'معرف العميل')
              }}
            >
              {shortId}
              <Copy className='mr-1 size-3' />
            </Button>
          )
        },
      },
      {
        accessorKey: 'bandId',
        header: 'معرف الفرقة',
        cell: ({ row }) => {
          const shortId = row.original.bandId.slice(0, 8)
          return (
            <Button
              variant='ghost'
              size='sm'
              className='h-auto p-1 font-mono text-xs'
              onClick={(e) => {
                e.stopPropagation()
                copyToClipboard(row.original.bandId, 'معرف الفرقة')
              }}
            >
              {shortId}
              <Copy className='mr-1 size-3' />
            </Button>
          )
        },
      },
      {
        accessorKey: 'guestCount',
        header: 'الضيوف',
      },
      {
        accessorKey: 'totalPrice',
        header: 'السعر الإجمالي',
        cell: ({ row }) =>
          `${row.original.totalPrice.toLocaleString('ar-SA')} ر.س`,
      },
      {
        accessorKey: 'depositAmount',
        header: 'المبلغ المقدم',
        cell: ({ row }) =>
          `${row.original.depositAmount.toLocaleString('ar-SA')} ر.س`,
      },
      {
        accessorKey: 'status',
        header: 'الحالة',
        cell: ({ row }) => (
          <Badge variant={statusVariants[row.original.status]}>
            {statusLabels[row.original.status]}
          </Badge>
        ),
      },
      {
        id: 'actions',
        cell: ({ row }) => {
          const actions = getAvailableActions(row.original)

          if (actions.length === 0) return null

          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant='ghost'
                  className='size-8 p-0'
                  aria-label='فتح القائمة'
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className='size-4' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align='end'>
                {actions.map((action, idx) => {
                  const Icon = action.icon
                  return (
                    <div key={idx}>
                      {idx > 0 && <DropdownMenuSeparator />}
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation()
                          action.action()
                        }}
                      >
                        <Icon className='ml-2 size-4' />
                        {action.label}
                      </DropdownMenuItem>
                    </div>
                  )
                })}
              </DropdownMenuContent>
            </DropdownMenu>
          )
        },
      },
    ],
    [getAvailableActions]
  )

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table's useReactTable returns functions that change identity
  const table = useReactTable({
    data: bookingsQuery.data?.items || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    rowCount: bookingsQuery.data?.total || 0,
  })

  // Loading state
  if (bookingsQuery.isLoading) {
    return (
      <div className='space-y-4'>
        <div className='space-y-2'>
          <Skeleton className='h-8 w-32' />
          <Skeleton className='h-4 w-64' />
        </div>
        <div className='flex gap-2'>
          <Skeleton className='h-10 w-40' />
          <Skeleton className='h-10 w-40' />
        </div>
        <div className='space-y-2'>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className='h-16 w-full' />
          ))}
        </div>
      </div>
    )
  }

  // Error state
  if (bookingsQuery.isError) {
    const errorMessage = getErrorMessage(bookingsQuery.error)
    return (
      <EmptyState
        icon={AlertCircle}
        title='حدث خطأ'
        description={errorMessage}
        action={
          <Button onClick={() => bookingsQuery.refetch()}>إعادة المحاولة</Button>
        }
      />
    )
  }

  const { items = [], total = 0 } = bookingsQuery.data || {}

  // Empty state
  const hasFilters = !!(status || bandId || userId || fromDate || toDate)
  
  // Validate date range
  const dateRangeError =
    fromDateInput && toDateInput && fromDateInput > toDateInput
      ? 'تاريخ البداية يجب أن يكون قبل تاريخ النهاية'
      : null

  // Toolbar component
  const renderToolbar = () => (
    <div className='space-y-2'>
      <div className='flex flex-wrap items-center gap-2'>
        <Select
          value={status || 'all'}
          onValueChange={(value) =>
            updateFilter('status', value === 'all' ? undefined : value)
          }
        >
          <SelectTrigger className='w-40'>
            <SelectValue placeholder='الحالة' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>الكل</SelectItem>
            <SelectItem value='pending'>قيد الانتظار</SelectItem>
            <SelectItem value='awaiting_deposit'>بانتظار الدفعة</SelectItem>
            <SelectItem value='confirmed'>مؤكد</SelectItem>
            <SelectItem value='rejected'>مرفوض</SelectItem>
            <SelectItem value='cancelled'>ملغي</SelectItem>
            <SelectItem value='completed'>مكتمل</SelectItem>
          </SelectContent>
        </Select>

        <Input
          placeholder='معرف الفرقة'
          value={bandIdInput}
          onChange={(e) => setBandIdInput(e.target.value)}
          onBlur={() => updateFilter('bandId', bandIdInput || undefined)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              updateFilter('bandId', bandIdInput || undefined)
            }
          }}
          className='w-40'
        />

        <Input
          placeholder='معرف العميل'
          value={userIdInput}
          onChange={(e) => setUserIdInput(e.target.value)}
          onBlur={() => updateFilter('userId', userIdInput || undefined)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              updateFilter('userId', userIdInput || undefined)
            }
          }}
          className='w-40'
        />

        <Input
          type='date'
          placeholder='من تاريخ'
          value={fromDateInput}
          onChange={(e) => {
            setFromDateInput(e.target.value)
            updateDateFilter('fromDate', e.target.value)
          }}
          className='w-40'
        />

        <Input
          type='date'
          placeholder='إلى تاريخ'
          value={toDateInput}
          onChange={(e) => {
            setToDateInput(e.target.value)
            updateDateFilter('toDate', e.target.value)
          }}
          className='w-40'
        />

        {hasFilters && (
          <Button variant='outline' onClick={clearFilters}>
            مسح الفلاتر
          </Button>
        )}
      </div>
      {dateRangeError && (
        <p className='text-sm text-destructive'>{dateRangeError}</p>
      )}
    </div>
  )
  
  if (items.length === 0) {
    return (
      <div className='space-y-4'>
        {renderToolbar()}

        <EmptyState
          icon={SearchX}
          title={hasFilters ? 'لا توجد نتائج' : 'لا توجد حجوزات'}
          description={
            hasFilters
              ? 'لم يتم العثور على حجوزات تطابق الفلاتر المحددة'
              : 'لم يتم إنشاء أي حجوزات بعد'
          }
        />
      </div>
    )
  }

  const pageCount = Math.ceil(total / limit)

  return (
    <div className='space-y-4'>
      {renderToolbar()}

      {/* Table */}
      <div className='rounded-md border'>
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className='flex items-center justify-between'>
        <div className='text-sm text-muted-foreground'>
          عرض {(page - 1) * limit + 1}–{Math.min(page * limit, total)} من {total}
        </div>
        <div className='flex items-center gap-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={() => updatePagination(page - 1)}
            disabled={page === 1}
          >
            السابق
          </Button>
          <div className='text-sm'>
            صفحة {page} من {pageCount}
          </div>
          <Button
            variant='outline'
            size='sm'
            onClick={() => updatePagination(page + 1)}
            disabled={page >= pageCount}
          >
            التالي
          </Button>
        </div>
      </div>

      {/* Dialogs */}
      <QuoteBookingDialog
        bookingId={quoteDialog.bookingId}
        open={quoteDialog.open}
        onOpenChange={(open) =>
          setQuoteDialog((prev) => ({ ...prev, open }))
        }
      />

      {statusDialog && (
        <UpdateStatusDialog
          bookingId={statusDialog.bookingId}
          newStatus={statusDialog.newStatus}
          open={statusDialog.open}
          onOpenChange={(open) =>
            setStatusDialog(open ? statusDialog : null)
          }
        />
      )}
    </div>
  )
}
