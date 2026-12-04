import { useMemo, useState, useEffect, useCallback } from 'react'
import { Link, getRouteApi } from '@tanstack/react-router'
import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { MoreHorizontal, AlertCircle, SearchX, Plus, Pencil, Trash2 } from 'lucide-react'
import { useBandsQuery, useGenresQuery } from './api/hooks'
import { getErrorMessage } from '@/lib/api'
import { formatPrice } from '@/lib/format'
import { useDebounce } from '@/hooks/use-debounce'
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
import { CreateBandDialog } from './components/create-band-dialog'
import { EditBandDialog } from './components/edit-band-dialog'
import { DeleteBandDialog } from './components/delete-band-dialog'
import type { BandListItem } from './types'

const route = getRouteApi('/_authenticated/bands/')

export function BandsListPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { page = 1, limit = 20, search: searchTerm, genreId } = search

  // Local state for search input (debounced)
  const [searchInput, setSearchInput] = useState(searchTerm || '')
  const debouncedSearch = useDebounce(searchInput, 400)

  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editingBand, setEditingBand] = useState<BandListItem | null>(null)
  const [deletingBand, setDeletingBand] = useState<BandListItem | null>(null)

  // Update URL when debounced search changes
  useEffect(() => {
    if (debouncedSearch !== searchTerm) {
      navigate({
        to: '.',
        search: (prev) => ({
          ...prev,
          search: debouncedSearch || undefined,
          page: 1,
        }),
      })
    }
  }, [debouncedSearch, searchTerm, navigate])

  // Fetch data
  const bandsQuery = useBandsQuery({ page, limit, search: searchTerm, genreId })
  const genresQuery = useGenresQuery()

  const updateFilter = useCallback(
    (key: 'genreId', value: string | undefined) => {
      navigate({
        to: '.',
        search: (prev) => ({ ...prev, [key]: value, page: 1 }),
      })
    },
    [navigate]
  )

  const updatePagination = useCallback(
    (newPage: number, newLimit?: number) => {
      navigate({
        to: '.',
        search: (prev) => ({
          ...prev,
          page: newPage,
          limit: newLimit !== undefined ? newLimit : prev.limit,
        }),
      })
    },
    [navigate]
  )

  const clearFilters = useCallback(() => {
    setSearchInput('')
    navigate({
      to: '.',
      search: (prev) => ({ page: 1, limit: prev.limit }),
    })
  }, [navigate])

  const columns = useMemo<ColumnDef<BandListItem>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'الاسم',
        cell: ({ row }) => (
          <Link
            to='/bands/$bandId'
            params={{ bandId: row.original.id }}
            className='font-medium hover:underline'
          >
            {row.original.name}
          </Link>
        ),
      },
      {
        accessorKey: 'bandType',
        header: 'النوع',
      },
      {
        accessorKey: 'genre',
        header: 'التصنيف',
        cell: ({ row }) => row.original.genre?.name || '—',
      },
      {
        accessorKey: 'category',
        header: 'الفئة',
        cell: ({ row }) => row.original.category?.name || '—',
      },
      {
        accessorKey: 'basePrice',
        header: 'السعر الأساسي',
        cell: ({ row }) => formatPrice(row.original.basePrice),
      },
      {
        accessorKey: 'performanceTypes',
        header: 'أنواع الأداء',
        cell: ({ row }) => {
          const types = row.original.performanceTypes
          if (!types || types.length === 0) return '—'

          const displayedTypes = types.slice(0, 3)
          const remaining = types.length - 3

          return (
            <div className='flex flex-wrap gap-1'>
              {displayedTypes.map((type) => (
                <Badge key={type.id} variant='secondary'>
                  {type.name}
                </Badge>
              ))}
              {remaining > 0 && <Badge variant='outline'>+{remaining}</Badge>}
            </div>
          )
        },
      },
      {
        id: 'actions',
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='ghost'
                className='size-8 p-0'
                aria-label='فتح القائمة'
              >
                <MoreHorizontal className='size-4' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuItem asChild>
                <Link
                  to='/bands/$bandId'
                  params={{ bandId: row.original.id }}
                >
                  عرض التفاصيل
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation()
                  setEditingBand(row.original)
                }}
              >
                <Pencil className='ml-2 size-4' />
                تعديل
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation()
                  setDeletingBand(row.original)
                }}
                className='text-destructive focus:text-destructive'
              >
                <Trash2 className='ml-2 size-4' />
                حذف
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  )

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table's useReactTable returns functions that change identity
  const table = useReactTable({
    data: bandsQuery.data?.items || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    rowCount: bandsQuery.data?.total || 0,
  })


  // Loading state
  if (bandsQuery.isLoading) {
    return (
      <div className='space-y-4'>
        <div className='space-y-2'>
          <Skeleton className='h-8 w-32' />
          <Skeleton className='h-4 w-64' />
        </div>
        <Skeleton className='h-10 w-full' />
        <div className='space-y-2'>
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className='h-16 w-full' />
          ))}
        </div>
      </div>
    )
  }

  // Error state
  if (bandsQuery.isError) {
    const errorMessage = getErrorMessage(bandsQuery.error)
    return (
      <div className='space-y-4'>
        <div>
          <h1 className='text-2xl font-bold'>الفرق</h1>
          <p className='text-muted-foreground'>
            إدارة الفرق الموسيقية المتاحة للحجز
          </p>
        </div>
        <EmptyState
          icon={AlertCircle}
          title='حدث خطأ'
          description={errorMessage}
          action={
            <Button onClick={() => bandsQuery.refetch()}>إعادة المحاولة</Button>
          }
        />
      </div>
    )
  }

  const { items = [], total = 0 } = bandsQuery.data || {}

  // Empty state
  const hasFilters = !!(searchTerm || genreId)
  if (items.length === 0) {
    return (
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <div>
            <h1 className='text-2xl font-bold'>الفرق</h1>
            <p className='text-muted-foreground'>
              إدارة الفرق الموسيقية المتاحة للحجز
            </p>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className='ml-2 size-4' />
            إضافة فرقة
          </Button>
        </div>
        
        {/* Toolbar */}
        <div className='flex items-center gap-2'>
          <Input
            placeholder='البحث في الفرق...'
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className='max-w-xs'
          />
          <Select
            value={genreId || ''}
            onValueChange={(value) =>
              updateFilter('genreId', value || undefined)
            }
          >
            <SelectTrigger className='w-40'>
              <SelectValue placeholder='التصنيف' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value=''>الكل</SelectItem>
              {genresQuery.data?.map((genre) => (
                <SelectItem key={genre.id} value={genre.id}>
                  {genre.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <EmptyState
          icon={SearchX}
          title={hasFilters ? 'لا توجد نتائج' : 'لا توجد فرق'}
          description={
            hasFilters
              ? 'لم يتم العثور على فرق تطابق البحث أو الفلاتر المحددة'
              : 'لم يتم إضافة أي فرق بعد'
          }
          action={
            hasFilters ? (
              <Button variant='outline' onClick={clearFilters}>
                مسح الفلاتر
              </Button>
            ) : undefined
          }
        />

        {/* Dialogs */}
        <CreateBandDialog
          open={createDialogOpen}
          onOpenChange={setCreateDialogOpen}
        />
      </div>
    )
  }

  const pageCount = Math.ceil(total / limit)

  // Data state
  return (
    <div className='space-y-4'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>الفرق</h1>
          <p className='text-muted-foreground'>
            إدارة الفرق الموسيقية المتاحة للحجز
          </p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)}>
          <Plus className='ml-2 size-4' />
          إضافة فرقة
        </Button>
      </div>

      {/* Toolbar */}
      <div className='flex items-center gap-2'>
        <Input
          placeholder='البحث في الفرق...'
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className='max-w-xs'
        />
        <Select
          value={genreId || ''}
          onValueChange={(value) => updateFilter('genreId', value || undefined)}
        >
          <SelectTrigger className='w-40'>
            <SelectValue placeholder='التصنيف' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value=''>الكل</SelectItem>
            {genresQuery.data?.map((genre) => (
              <SelectItem key={genre.id} value={genre.id}>
                {genre.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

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
              <TableRow
                key={row.id}
                className='cursor-pointer'
                onClick={() => {
                  navigate({
                    to: '/bands/$bandId',
                    params: { bandId: row.original.id },
                  })
                }}
              >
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
      <CreateBandDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />

      {editingBand && (
        <EditBandDialog
          band={editingBand as any}
          open={!!editingBand}
          onOpenChange={(open) => !open && setEditingBand(null)}
        />
      )}

      {deletingBand && (
        <DeleteBandDialog
          bandId={deletingBand.id}
          bandName={deletingBand.name}
          open={!!deletingBand}
          onOpenChange={(open) => !open && setDeletingBand(null)}
        />
      )}
    </div>
  )
}
