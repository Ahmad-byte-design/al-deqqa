import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, Plus, Trash2, Upload, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useUploadBandMediaMutation } from '../api/hooks'
import { toast } from 'sonner'
import type { BandDetails } from '../types'

const bandFormSchema = z.object({
  name: z.string().min(2, 'يجب أن يتكون الاسم من 2 حرف على الأقل').max(150, 'الحد الأقصى 150 حرف'),
  description: z.string().optional(),
  bandType: z.string().min(1, 'نوع الفرقة مطلوب').max(50, 'الحد الأقصى 50 حرف'),
  basePrice: z.coerce.number().min(0, 'السعر يجب أن يكون موجب أو صفر').optional(),
  bandComposition: z.string().optional(),
  memberCount: z.coerce.number().int().min(1, 'يجب أن يكون العدد 1 على الأقل').max(100, 'الحد الأقصى 100 عضو').optional(),
  properties: z.string().optional(),
  media: z.array(z.object({
    mediaUrl: z.string(),
    mediaType: z.enum(['image', 'video']),
  })).optional(),
  songs: z.array(z.object({
    title: z.string().min(1, 'عنوان الأغنية مطلوب').max(200, 'الحد الأقصى 200 حرف'),
  })).optional(),
  packages: z.array(z.object({
    name: z.string().min(1, 'اسم الباقة مطلوب').max(150, 'الحد الأقصى 150 حرف'),
    description: z.string().optional(),
    price: z.coerce.number().min(0, 'السعر يجب أن يكون موجب أو صفر'),
    durationMinutes: z.coerce.number().int().min(1, 'المدة يجب أن تكون دقيقة واحدة على الأقل'),
    includedSongsCount: z.coerce.number().int().min(0, 'العدد يجب أن يكون موجب أو صفر'),
  })).optional(),
  addons: z.array(z.object({
    name: z.string().min(1, 'اسم الإضافة مطلوب').max(150, 'الحد الأقصى 150 حرف'),
    description: z.string().optional(),
    price: z.coerce.number().min(0, 'السعر يجب أن يكون موجب أو صفر'),
  })).optional(),
  contacts: z.array(z.object({
    contactType: z.string().min(1, 'نوع التواصل مطلوب').max(50, 'الحد الأقصى 50 حرف'),
    contactValue: z.string().min(1, 'قيمة التواصل مطلوبة').max(255, 'الحد الأقصى 255 حرف'),
  })).optional(),
})

type BandFormValues = z.infer<typeof bandFormSchema>

interface BandFormProps {
  defaultValues?: BandDetails | null
  onSubmit: (values: BandFormValues) => void | Promise<void>
  isSubmitting?: boolean
}

export function BandForm({ defaultValues, onSubmit, isSubmitting }: BandFormProps) {
  const uploadMediaMutation = useUploadBandMediaMutation()
  const [uploadingImage, setUploadingImage] = useState(false)

  // Parse properties JSON if editing
  const propertiesStr = defaultValues?.properties 
    ? JSON.stringify(defaultValues.properties, null, 2)
    : ''

  const form = useForm<BandFormValues>({
    resolver: zodResolver(bandFormSchema),
    defaultValues: {
      name: defaultValues?.name || '',
      description: defaultValues?.description || '',
      bandType: defaultValues?.bandType || '',
      basePrice: defaultValues?.basePrice || undefined,
      bandComposition: defaultValues?.bandComposition || '',
      memberCount: defaultValues?.memberCount || undefined,
      properties: propertiesStr,
      media: defaultValues?.media || [],
      songs: defaultValues?.songs?.map(s => ({ title: s.title })) || [],
      packages: defaultValues?.packages || [],
      addons: defaultValues?.addons || [],
      contacts: defaultValues?.contacts || [],
    },
  })

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      toast.error('نوع الملف غير صحيح. الأنواع المدعومة: JPEG, PNG, WebP')
      return
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      toast.error('حجم الملف كبير جدًا. الحد الأقصى 5 ميجابايت')
      return
    }

    try {
      setUploadingImage(true)
      const result = await uploadMediaMutation.mutateAsync(file)
      
      const currentMedia = form.getValues('media') || []
      
      // Check image limit (3 images max)
      const imageCount = currentMedia.filter(m => m.mediaType === 'image').length
      if (imageCount >= 3) {
        toast.error('تم الوصول للحد الأقصى (3 صور)')
        return
      }

      form.setValue('media', [
        ...currentMedia,
        { mediaUrl: result.mediaUrl, mediaType: 'image' },
      ])
      
      toast.success('تم رفع الصورة بنجاح')
    } catch (error) {
      toast.error('فشل رفع الصورة')
    } finally {
      setUploadingImage(false)
      e.target.value = '' // Reset input
    }
  }

  const removeMedia = (index: number) => {
    const currentMedia = form.getValues('media') || []
    form.setValue('media', currentMedia.filter((_, i) => i !== index))
  }

  const addSong = () => {
    const currentSongs = form.getValues('songs') || []
    form.setValue('songs', [...currentSongs, { title: '' }])
  }

  const removeSong = (index: number) => {
    const currentSongs = form.getValues('songs') || []
    form.setValue('songs', currentSongs.filter((_, i) => i !== index))
  }

  const addPackage = () => {
    const currentPackages = form.getValues('packages') || []
    form.setValue('packages', [
      ...currentPackages,
      { name: '', description: '', price: 0, durationMinutes: 0, includedSongsCount: 0 },
    ])
  }

  const removePackage = (index: number) => {
    const currentPackages = form.getValues('packages') || []
    form.setValue('packages', currentPackages.filter((_, i) => i !== index))
  }

  const addAddon = () => {
    const currentAddons = form.getValues('addons') || []
    form.setValue('addons', [
      ...currentAddons,
      { name: '', description: '', price: 0 },
    ])
  }

  const removeAddon = (index: number) => {
    const currentAddons = form.getValues('addons') || []
    form.setValue('addons', currentAddons.filter((_, i) => i !== index))
  }

  const addContact = () => {
    const currentContacts = form.getValues('contacts') || []
    form.setValue('contacts', [
      ...currentContacts,
      { contactType: '', contactValue: '' },
    ])
  }

  const removeContact = (index: number) => {
    const currentContacts = form.getValues('contacts') || []
    form.setValue('contacts', currentContacts.filter((_, i) => i !== index))
  }

  const handleFormSubmit = async (values: BandFormValues) => {
    // Parse properties JSON
    let properties: Record<string, unknown> | undefined
    if (values.properties) {
      try {
        properties = JSON.parse(values.properties)
      } catch (error) {
        form.setError('properties', {
          message: 'تنسيق JSON غير صحيح',
        })
        return
      }
    }

    // Build the final input
    const input: BandFormValues = {
      ...values,
      properties: properties ? JSON.stringify(properties) : undefined,
    }

    await onSubmit(input)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className='space-y-6'>
        {/* Basic Information */}
        <div className='space-y-4'>
          <h3 className='text-lg font-semibold'>المعلومات الأساسية</h3>
          
          <FormField
            control={form.control}
            name='name'
            render={({ field }) => (
              <FormItem>
                <FormLabel>اسم الفرقة *</FormLabel>
                <FormControl>
                  <Input {...field} placeholder='أدخل اسم الفرقة' />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name='description'
            render={({ field }) => (
              <FormItem>
                <FormLabel>الوصف</FormLabel>
                <FormControl>
                  <Textarea {...field} placeholder='وصف الفرقة' rows={3} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <FormField
              control={form.control}
              name='bandType'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نوع الفرقة *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder='مثال: فرقة موسيقية، DJ، إلخ' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='basePrice'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>السعر الأساسي (ريال)</FormLabel>
                  <FormControl>
                    <Input type='number' {...field} placeholder='0' min='0' step='0.01' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
            <FormField
              control={form.control}
              name='bandComposition'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تكوين الفرقة</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder='مثال: غيتار، دربكة، عود' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name='memberCount'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>عدد الأعضاء</FormLabel>
                  <FormControl>
                    <Input type='number' {...field} placeholder='0' min='1' max='100' />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name='properties'
            render={({ field }) => (
              <FormItem>
                <FormLabel>خصائص إضافية (JSON)</FormLabel>
                <FormControl>
                  <Textarea {...field} placeholder='{"key": "value"}' rows={3} />
                </FormControl>
                <FormDescription>
                  خصائص مخصصة بصيغة JSON (اختياري)
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Media Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>الصور والفيديوهات</h3>
            <div>
              <input
                type='file'
                id='image-upload'
                accept='image/jpeg,image/png,image/webp'
                onChange={handleImageUpload}
                className='hidden'
                disabled={uploadingImage}
              />
              <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => document.getElementById('image-upload')?.click()}
                disabled={uploadingImage || (form.watch('media')?.filter(m => m.mediaType === 'image').length || 0) >= 3}
              >
                {uploadingImage ? (
                  <>
                    <Loader2 className='mr-2 size-4 animate-spin' />
                    جاري الرفع...
                  </>
                ) : (
                  <>
                    <Upload className='mr-2 size-4' />
                    رفع صورة
                  </>
                )}
              </Button>
            </div>
          </div>

          <FormDescription>
            الحد الأقصى: 3 صور و 1 فيديو. الصور المدعومة: JPEG, PNG, WebP. الحد الأقصى للملف: 5 ميجابايت
          </FormDescription>

          {form.watch('media')?.length ? (
            <div className='grid grid-cols-2 gap-4 md:grid-cols-3'>
              {form.watch('media')?.map((media, index) => (
                <div key={index} className='relative rounded-lg border p-2'>
                  {media.mediaType === 'image' ? (
                    <img
                      src={media.mediaUrl}
                      alt={`صورة ${index + 1}`}
                      className='h-32 w-full rounded object-cover'
                    />
                  ) : (
                    <div className='flex h-32 items-center justify-center rounded bg-muted'>
                      <span className='text-sm text-muted-foreground'>فيديو</span>
                    </div>
                  )}
                  <Button
                    type='button'
                    variant='destructive'
                    size='icon'
                    className='absolute -top-2 -right-2 size-6 rounded-full'
                    onClick={() => removeMedia(index)}
                  >
                    <X className='size-3' />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>لا توجد صور أو فيديوهات بعد</p>
          )}
        </div>

        {/* Songs Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>الأغاني</h3>
            <Button type='button' variant='outline' size='sm' onClick={addSong}>
              <Plus className='mr-2 size-4' />
              إضافة أغنية
            </Button>
          </div>

          {form.watch('songs')?.length ? (
            <div className='space-y-2'>
              {form.watch('songs')?.map((_, index) => (
                <div key={index} className='flex gap-2'>
                  <FormField
                    control={form.control}
                    name={`songs.${index}.title`}
                    render={({ field }) => (
                      <FormItem className='flex-1'>
                        <FormControl>
                          <Input {...field} placeholder='عنوان الأغنية' />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() => removeSong(index)}
                  >
                    <Trash2 className='size-4' />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>لا توجد أغاني بعد</p>
          )}
        </div>

        {/* Packages Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>الباقات</h3>
            <Button type='button' variant='outline' size='sm' onClick={addPackage}>
              <Plus className='mr-2 size-4' />
              إضافة باقة
            </Button>
          </div>

          {form.watch('packages')?.length ? (
            <div className='space-y-4'>
              {form.watch('packages')?.map((_, index) => (
                <div key={index} className='rounded-lg border p-4 space-y-3'>
                  <div className='flex items-center justify-between'>
                    <h4 className='text-sm font-medium'>باقة #{index + 1}</h4>
                    <Button
                      type='button'
                      variant='ghost'
                      size='icon'
                      onClick={() => removePackage(index)}
                    >
                      <Trash2 className='size-4' />
                    </Button>
                  </div>

                  <FormField
                    control={form.control}
                    name={`packages.${index}.name`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>اسم الباقة</FormLabel>
                        <FormControl>
                          <Input {...field} placeholder='اسم الباقة' />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`packages.${index}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الوصف</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder='وصف الباقة' rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className='grid grid-cols-3 gap-2'>
                    <FormField
                      control={form.control}
                      name={`packages.${index}.price`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>السعر (ريال)</FormLabel>
                          <FormControl>
                            <Input type='number' {...field} min='0' step='0.01' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`packages.${index}.durationMinutes`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>المدة (دقيقة)</FormLabel>
                          <FormControl>
                            <Input type='number' {...field} min='1' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`packages.${index}.includedSongsCount`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>عدد الأغاني</FormLabel>
                          <FormControl>
                            <Input type='number' {...field} min='0' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>لا توجد باقات بعد</p>
          )}
        </div>

        {/* Addons Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>الخدمات الإضافية</h3>
            <Button type='button' variant='outline' size='sm' onClick={addAddon}>
              <Plus className='mr-2 size-4' />
              إضافة خدمة
            </Button>
          </div>

          {form.watch('addons')?.length ? (
            <div className='space-y-3'>
              {form.watch('addons')?.map((_, index) => (
                <div key={index} className='rounded-lg border p-4 space-y-3'>
                  <div className='flex items-center justify-between'>
                    <h4 className='text-sm font-medium'>خدمة #{index + 1}</h4>
                    <Button
                      type='button'
                      variant='ghost'
                      size='icon'
                      onClick={() => removeAddon(index)}
                    >
                      <Trash2 className='size-4' />
                    </Button>
                  </div>

                  <div className='grid grid-cols-2 gap-3'>
                    <FormField
                      control={form.control}
                      name={`addons.${index}.name`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>اسم الخدمة</FormLabel>
                          <FormControl>
                            <Input {...field} placeholder='اسم الخدمة' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`addons.${index}.price`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>السعر (ريال)</FormLabel>
                          <FormControl>
                            <Input type='number' {...field} min='0' step='0.01' />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name={`addons.${index}.description`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الوصف</FormLabel>
                        <FormControl>
                          <Textarea {...field} placeholder='وصف الخدمة' rows={2} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>لا توجد خدمات إضافية بعد</p>
          )}
        </div>

        {/* Contacts Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>معلومات التواصل</h3>
            <Button type='button' variant='outline' size='sm' onClick={addContact}>
              <Plus className='mr-2 size-4' />
              إضافة وسيلة تواصل
            </Button>
          </div>

          {form.watch('contacts')?.length ? (
            <div className='space-y-2'>
              {form.watch('contacts')?.map((_, index) => (
                <div key={index} className='flex gap-2'>
                  <FormField
                    control={form.control}
                    name={`contacts.${index}.contactType`}
                    render={({ field }) => (
                      <FormItem className='flex-1'>
                        <FormControl>
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder='نوع التواصل' />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value='phone'>هاتف</SelectItem>
                              <SelectItem value='email'>بريد إلكتروني</SelectItem>
                              <SelectItem value='whatsapp'>واتساب</SelectItem>
                              <SelectItem value='instagram'>إنستغرام</SelectItem>
                              <SelectItem value='twitter'>تويتر</SelectItem>
                              <SelectItem value='website'>موقع إلكتروني</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`contacts.${index}.contactValue`}
                    render={({ field }) => (
                      <FormItem className='flex-[2]'>
                        <FormControl>
                          <Input {...field} placeholder='القيمة' />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type='button'
                    variant='ghost'
                    size='icon'
                    onClick={() => removeContact(index)}
                  >
                    <Trash2 className='size-4' />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>لا توجد وسائل تواصل بعد</p>
          )}
        </div>

        {/* Submit Button */}
        <div className='flex justify-end gap-2'>
          <Button type='submit' disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className='mr-2 size-4 animate-spin' />
                جاري الحفظ...
              </>
            ) : (
              'حفظ'
            )}
          </Button>
        </div>
      </form>
    </Form>
  )
}
