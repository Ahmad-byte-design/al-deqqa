import { useMemo, useState, useEffect, useCallback } from 'react'
import { Link, getRouteApi } from '@tanstack/react-router'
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
  Plus,
  Pencil,
  Trash2,
} from 'lucide-react'
import { getErrorMessage } from '@/lib/api'
import { formatPrice } from '@/lib/format'
import { useDebounce } from '@/hooks/use-debounce'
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
import { useBandsQuery } from './api/hooks'
import { CreateBandDialog } from './components/create-band-dialog'
import { DeleteBandDialog } from './components/delete-band-dialog'
import { EditBandDialog } from './components/edit-band-dialog'
import type { BandListItem } from './types'

const route = getRouteApi('/_authenticated/bands/')

export function BandsListPage() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { search: searchTerm } = search

  // Local state for search input (debounced)
  const [searchInput, setSearchInput] = useState(searchTerm || '')
  const debouncedSearch = useDebounce(searchInput, 400)

  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editingBandId, setEditingBandId] = useState<string | null>(null)
  const [deletingBand, setDeletingBand] = useState<BandListItem | null>(null)

  // Update URL when debounced search changes
  useEffect(() => {
    if (debouncedSearch !== searchTerm) {
      navigate({
        to: '.',
        search: (prev) => ({
          ...prev,
          search: debouncedSearch || undefined,
        }),
      })
    }
  }, [debouncedSearch, searchTerm, navigate])

  // Fetch data
  const bandsQuery = useBandsQuery()
  const filteredBands = useMemo(() => {
    const bands = bandsQuery.data ?? []
    const query = searchTerm?.trim().toLocaleLowerCase()
    return query
      ? bands.filter((band) => band.name.toLocaleLowerCase().includes(query))
      : bands
  }, [bandsQuery.data, searchTerm])

  const clearSearch = useCallback(() => {
    setSearchInput('')
    navigate({
      to: '.',
      search: () => ({}),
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
                <Link to='/bands/$bandId' params={{ bandId: row.original.id }}>
                  عرض التفاصيل
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => {
                  e.stopPropagation()
                  setEditingBandId(row.original.id)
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
    data: filteredBands,
    columns,
    getCoreRowModel: getCoreRowModel(),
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

  // Empty state
  const hasFilters = !!searchTerm
  if (filteredBands.length === 0) {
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
        </div>

        <EmptyState
          icon={SearchX}
          title={hasFilters ? 'لا توجد نتائج' : 'لا توجد فرق'}
          description={
            hasFilters
              ? 'لم يتم العثور على فرق تطابق البحث المحدد'
              : 'لم يتم إضافة أي فرق بعد'
          }
          action={
            hasFilters ? (
              <Button variant='outline' onClick={clearSearch}>
                مسح البحث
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

      {/* Dialogs */}
      <CreateBandDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
      />

      {editingBandId && (
        <EditBandDialog
          bandId={editingBandId}
          open={!!editingBandId}
          onOpenChange={(open) => !open && setEditingBandId(null)}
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
