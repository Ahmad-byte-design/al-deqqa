import { useMemo, useState } from 'react'
import { isAxiosError } from 'axios'
import {
  AlertCircle,
  CalendarDays,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Tags,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { EmptyState } from '@/components/empty-state'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search as GlobalSearch } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { useEventTypesQuery } from './api/hooks'
import { DeleteEventTypeDialog } from './components/delete-event-type-dialog'
import { EventTypeFormDialog } from './components/event-type-form-dialog'
import {
  filterEventTypes,
  formatEventTypeDate,
  getEventTypeErrorMessage,
} from './event-types.utils'
import type { EventType } from './types'

type FormDialogState =
  { mode: 'create' } | { mode: 'edit'; eventType: EventType }

const EMPTY_EVENT_TYPES: EventType[] = []

export function EventTypesPage() {
  const [search, setSearch] = useState('')
  const [formDialog, setFormDialog] = useState<FormDialogState | null>(null)
  const [deleteEventType, setDeleteEventType] = useState<EventType | null>(null)
  const eventTypesQuery = useEventTypesQuery()

  const eventTypes = eventTypesQuery.data ?? EMPTY_EVENT_TYPES
  const filteredEventTypes = useMemo(
    () => filterEventTypes(eventTypes, search),
    [eventTypes, search]
  )

  const isForbidden =
    isAxiosError(eventTypesQuery.error) &&
    eventTypesQuery.error.response?.status === 403
  const hasSearch = search.trim().length > 0

  return (
    <>
      <Header>
        <GlobalSearch />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
          <div className='space-y-2'>
            <h1 className='text-2xl font-bold tracking-tight'>
              أنواع المناسبات
            </h1>
            <p className='text-muted-foreground'>
              إدارة أنواع المناسبات المتاحة للحجوزات.
            </p>
          </div>
          <Button onClick={() => setFormDialog({ mode: 'create' })}>
            <Plus className='size-4' />
            إضافة نوع مناسبة
          </Button>
        </div>

        <div className='mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
          <div className='relative w-full sm:max-w-sm'>
            <Search className='pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
            <Input
              aria-label='البحث عن نوع مناسبة'
              placeholder='ابحث عن مناسبة...'
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className='ps-9'
            />
          </div>
          {eventTypesQuery.data && (
            <p className='text-sm text-muted-foreground' aria-live='polite'>
              {hasSearch
                ? `النتائج: ${filteredEventTypes.length} من ${eventTypes.length}`
                : `إجمالي الأنواع: ${eventTypes.length}`}
            </p>
          )}
        </div>

        {eventTypesQuery.isError ? (
          <EmptyState
            icon={AlertCircle}
            title={
              isForbidden ? 'غير مصرح بالوصول' : 'تعذر تحميل أنواع المناسبات'
            }
            description={getEventTypeErrorMessage(
              eventTypesQuery.error,
              'list'
            )}
            action={
              <Button
                variant='outline'
                onClick={() => void eventTypesQuery.refetch()}
                disabled={eventTypesQuery.isFetching}
              >
                <RefreshCw
                  className={`me-2 size-4 ${eventTypesQuery.isFetching ? 'animate-spin' : ''}`}
                />
                إعادة المحاولة
              </Button>
            }
          />
        ) : eventTypesQuery.isLoading ? (
          <div
            className='rounded-md border'
            role='status'
            aria-label='جاري تحميل أنواع المناسبات'
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم المناسبة</TableHead>
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead>آخر تحديث</TableHead>
                  <TableHead className='w-16'>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    {Array.from({ length: 4 }, (_, cellIndex) => (
                      <TableCell key={cellIndex}>
                        <Skeleton className='h-4 w-28' />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : filteredEventTypes.length === 0 ? (
          <EmptyState
            icon={hasSearch ? Search : CalendarDays}
            title={
              hasSearch ? 'لا توجد نتائج مطابقة' : 'لا توجد أنواع مناسبات بعد'
            }
            description={
              hasSearch
                ? 'جرّب البحث باسم مختلف أو امسح عبارة البحث.'
                : 'أضف نوع المناسبة الأول ليكون متاحاً في الحجوزات.'
            }
            action={
              hasSearch ? (
                <Button variant='outline' onClick={() => setSearch('')}>
                  مسح البحث
                </Button>
              ) : (
                <Button onClick={() => setFormDialog({ mode: 'create' })}>
                  <Plus className='size-4' />
                  إضافة نوع مناسبة
                </Button>
              )
            }
          />
        ) : (
          <div className='rounded-md border'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>اسم المناسبة</TableHead>
                  <TableHead>تاريخ الإنشاء</TableHead>
                  <TableHead>آخر تحديث</TableHead>
                  <TableHead className='w-16'>الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEventTypes.map((eventType) => (
                  <TableRow key={eventType.id}>
                    <TableCell className='font-medium'>
                      <span className='inline-flex items-center gap-2'>
                        <Tags className='size-4 text-muted-foreground' />
                        {eventType.name}
                      </span>
                    </TableCell>
                    <TableCell>
                      {formatEventTypeDate(eventType.createdAt)}
                    </TableCell>
                    <TableCell>
                      {formatEventTypeDate(eventType.updatedAt)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant='ghost'
                            size='icon'
                            aria-label={`إجراءات ${eventType.name}`}
                          >
                            <MoreHorizontal className='size-4' />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align='end'>
                          <DropdownMenuItem
                            onSelect={() =>
                              setFormDialog({ mode: 'edit', eventType })
                            }
                          >
                            تعديل الاسم
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            variant='destructive'
                            onSelect={() => setDeleteEventType(eventType)}
                          >
                            حذف النوع
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className='flex items-center justify-between border-t px-4 py-3 text-sm text-muted-foreground'>
              <span>{filteredEventTypes.length} نوع مناسبة</span>
              <Badge variant='outline'>مرتبة حسب الاسم</Badge>
            </div>
          </div>
        )}
      </Main>

      {formDialog && (
        <EventTypeFormDialog
          key={
            formDialog.mode === 'edit'
              ? `edit-${formDialog.eventType.id}`
              : 'create'
          }
          eventType={
            formDialog.mode === 'edit' ? formDialog.eventType : undefined
          }
          open
          onOpenChange={(open) => {
            if (!open) setFormDialog(null)
          }}
        />
      )}
      {deleteEventType && (
        <DeleteEventTypeDialog
          eventType={deleteEventType}
          open
          onOpenChange={(open) => {
            if (!open) setDeleteEventType(null)
          }}
        />
      )}
    </>
  )
}
