import {
  Link,
  useParams,
  getRouteApi,
} from '@tanstack/react-router'
import {
  ArrowRight,
  ExternalLink,
  Play,
  AlertCircle,
  PackageOpen,
  Pencil,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import { useBandQuery } from './api/hooks'
import { getErrorMessage } from '@/lib/api'
import { formatPrice } from '@/lib/format'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { EmptyState } from '@/components/empty-state'
import { EditBandDialog } from './components/edit-band-dialog'
import { DeleteBandDialog } from './components/delete-band-dialog'

const route = getRouteApi('/_authenticated/bands/$bandId/')

export function BandDetailsPage() {
  const { bandId } = useParams({ from: '/_authenticated/bands/$bandId/' })
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const bandQuery = useBandQuery(bandId)

  // Dialog states
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const bandQuery = useBandQuery(bandId)

  const currentTab = search.tab ?? 'overview'

  const changeTab = (
    tab: 'overview' | 'packages' | 'addons' | 'media' | 'songs' | 'reviews'
  ) => {
    navigate({
      search: (prev) => ({ ...prev, tab }),
    })
  }

  // Loading state
  if (bandQuery.isLoading) {
    return (
      <div className='space-y-4'>
        <Skeleton className='h-10 w-32' />
        <Skeleton className='h-32 w-full' />
        <Skeleton className='h-64 w-full' />
      </div>
    )
  }

  // Error state - 404
  if (bandQuery.isError) {
    const error = bandQuery.error as { response?: { status?: number } }
    if (error.response?.status === 404) {
      return (
        <div className='space-y-4'>
          <Link to='/bands'>
            <Button variant='ghost' size='sm'>
              <ArrowRight className='me-2 size-4' />
              العودة إلى القائمة
            </Button>
          </Link>
          <EmptyState
            icon={PackageOpen}
            title='الفرقة غير موجودة'
            description='لم يتم العثور على الفرقة المطلوبة'
            action={
              <Link to='/bands'>
                <Button>العودة إلى قائمة الفرق</Button>
              </Link>
            }
          />
        </div>
      )
    }

    // Other errors
    const errorMessage = getErrorMessage(bandQuery.error)
    return (
      <div className='space-y-4'>
        <Link to='/bands'>
          <Button variant='ghost' size='sm'>
            <ArrowRight className='me-2 size-4' />
            العودة إلى القائمة
          </Button>
        </Link>
        <EmptyState
          icon={AlertCircle}
          title='حدث خطأ'
          description={errorMessage}
          action={
            <Button onClick={() => bandQuery.refetch()}>إعادة المحاولة</Button>
          }
        />
      </div>
    )
  }

  const band = bandQuery.data
  if (!band) {
    return null // Should not happen, but TypeScript needs this
  }

  return (
    <div className='space-y-6'>
      {/* Back link */}
      <Link to='/bands'>
        <Button variant='ghost' size='sm'>
          <ArrowRight className='me-2 size-4' />
          العودة إلى القائمة
        </Button>
      </Link>

      {/* Band header */}
      <div className='flex items-start justify-between'>
        <div>
          <h1 className='text-3xl font-bold'>{band.name}</h1>
          {band.description && (
            <p className='mt-2 text-muted-foreground'>{band.description}</p>
          )}
        </div>
        <div className='flex gap-2'>
          <Button
            variant='outline'
            size='sm'
            onClick={() => setEditDialogOpen(true)}
          >
            <Pencil className='ml-2 size-4' />
            تعديل
          </Button>
          <Button
            variant='outline'
            size='sm'
            onClick={() => setDeleteDialogOpen(true)}
            className='text-destructive hover:text-destructive'
          >
            <Trash2 className='ml-2 size-4' />
            حذف
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={currentTab} onValueChange={changeTab}>
        <TabsList>
          <TabsTrigger value='overview'>نظرة عامة</TabsTrigger>
          <TabsTrigger value='packages'>الباقات</TabsTrigger>
          <TabsTrigger value='addons'>الإضافات</TabsTrigger>
          <TabsTrigger value='media'>الوسائط</TabsTrigger>
          <TabsTrigger value='songs'>الأغاني</TabsTrigger>
          <TabsTrigger value='reviews'>التقييمات</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value='overview' className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>المعلومات الأساسية</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid gap-4 md:grid-cols-2'>
                <div>
                  <div className='text-sm font-medium text-muted-foreground'>
                    النوع
                  </div>
                  <div className='text-base'>{band.bandType}</div>
                </div>
                <div>
                  <div className='text-sm font-medium text-muted-foreground'>
                    السعر الأساسي
                  </div>
                  <div className='text-base font-semibold'>
                    {formatPrice(band.basePrice)}
                  </div>
                </div>
                {band.genre && (
                  <div>
                    <div className='text-sm font-medium text-muted-foreground'>
                      التصنيف
                    </div>
                    <div className='text-base'>{band.genre.name}</div>
                  </div>
                )}
                {band.category && (
                  <div>
                    <div className='text-sm font-medium text-muted-foreground'>
                      الفئة
                    </div>
                    <div className='text-base'>{band.category.name}</div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Performance Types */}
          {band.performanceTypes && band.performanceTypes.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>أنواع الأداء</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='flex flex-wrap gap-2'>
                  {band.performanceTypes.map((type) => (
                    <TooltipProvider key={type.id}>
                      <Tooltip>
                        <TooltipTrigger>
                          <Badge variant='secondary' className='cursor-help'>
                            {type.name}
                          </Badge>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{type.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Contacts */}
          {band.contacts && band.contacts.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>معلومات الاتصال</CardTitle>
              </CardHeader>
              <CardContent>
                <div className='space-y-2'>
                  {band.contacts.map((contact, index) => (
                    <div key={contact.id || index} className='flex gap-2'>
                      <span className='font-medium text-muted-foreground'>
                        {contact.contactType || 'تواصل'}:
                      </span>
                      <span>{contact.contactValue}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Media Preview */}
          {band.media && band.media.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>معرض الوسائط</CardTitle>
                <CardDescription>عرض أول 6 عناصر</CardDescription>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-2 gap-4 md:grid-cols-3'>
                  {band.media.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className='relative aspect-video overflow-hidden rounded-lg border'
                    >
                      {item.mediaType === 'image' ? (
                        <img
                          src={item.mediaUrl}
                          alt='Band media'
                          className='size-full object-cover'
                        />
                      ) : (
                        <a
                          href={item.mediaUrl}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='flex size-full items-center justify-center bg-muted hover:bg-muted/80'
                        >
                          <Play className='size-12 text-muted-foreground' />
                          <ExternalLink className='absolute end-2 top-2 size-4' />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Placeholder tabs */}
        <TabsContent value='packages'>
          <EmptyState
            icon={PackageOpen}
            title='الباقات'
            description='سيتم عرض باقات الفرقة هنا'
          />
        </TabsContent>
        <TabsContent value='addons'>
          <EmptyState
            icon={PackageOpen}
            title='الإضافات'
            description='سيتم عرض الخدمات الإضافية هنا'
          />
        </TabsContent>
        <TabsContent value='media'>
          <EmptyState
            icon={PackageOpen}
            title='الوسائط'
            description='سيتم عرض جميع الصور والفيديوهات هنا'
          />
        </TabsContent>
        <TabsContent value='songs'>
          <EmptyState
            icon={PackageOpen}
            title='الأغاني'
            description='سيتم عرض مكتبة أغاني الفرقة هنا'
          />
          {/* Contract: songs are read-only here (POST /bands/{id}/songs is public, no delete endpoint) */}
        </TabsContent>
        <TabsContent value='reviews'>
          <EmptyState
            icon={PackageOpen}
            title='التقييمات'
            description='سيتم عرض تقييمات العملاء هنا'
          />
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <EditBandDialog
        band={band}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />

      <DeleteBandDialog
        bandId={band.id}
        bandName={band.name}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        redirectAfterDelete={true}
      />
    </div>
  )
}
