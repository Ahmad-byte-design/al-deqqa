import { useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Plus, Trash2, Upload, X } from 'lucide-react'
import { toast } from 'sonner'
import { getErrorMessage } from '@/lib/api'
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useUploadBandMediaMutation } from '../api/hooks'
import type { BandDetails, BandInput } from '../types'
import {
  bandFormSchema,
  isJsonObject,
  type BandFormValues,
} from './band-form-schema'

export interface BandFormChanges {
  properties: boolean
  media: boolean
  songs: boolean
  packages: boolean
  addons: boolean
  contacts: boolean
}

interface BandFormProps {
  defaultValues?: BandDetails | null
  onSubmit: (
    values: BandInput,
    changes: BandFormChanges
  ) => void | Promise<void>
  isSubmitting?: boolean
}

export function BandForm({
  defaultValues,
  onSubmit,
  isSubmitting,
}: BandFormProps) {
  const uploadMediaMutation = useUploadBandMediaMutation()
  const [uploadingImage, setUploadingImage] = useState(false)

  // Parse properties JSON if editing
  const propertiesStr =
    defaultValues?.properties != null
      ? JSON.stringify(defaultValues.properties, null, 2)
      : ''

  const form = useForm<BandFormValues>({
    resolver: zodResolver(bandFormSchema),
    defaultValues: {
      name: defaultValues?.name ?? '',
      description: defaultValues?.description ?? '',
      bandType: defaultValues?.bandType ?? '',
      basePrice:
        defaultValues?.basePrice == null ? '' : String(defaultValues.basePrice),
      bandComposition: defaultValues?.bandComposition ?? '',
      memberCount:
        defaultValues?.memberCount == null
          ? ''
          : String(defaultValues.memberCount),
      properties: propertiesStr,
      media:
        defaultValues?.media?.map(({ mediaUrl, mediaType }) => ({
          mediaUrl,
          mediaType,
        })) ?? [],
      songs: defaultValues?.songs?.map(({ title }) => ({ title })) ?? [],
      packages:
        defaultValues?.packages?.map((item) => ({
          name: item.name,
          description: item.description ?? '',
          price: String(item.price),
          durationMinutes: String(item.durationMinutes),
          includedSongsCount: String(item.includedSongsCount),
          isActive: item.isActive,
        })) ?? [],
      addons:
        defaultValues?.addons?.map(({ name, description, price }) => ({
          name,
          description: description ?? '',
          price: String(price),
        })) ?? [],
      contacts:
        defaultValues?.contacts?.map(({ contactType, contactValue }) => ({
          contactType: contactType ?? '',
          contactValue: contactValue ?? '',
        })) ?? [],
    },
  })
  const { dirtyFields } = form.formState
  const media = useWatch({ control: form.control, name: 'media' }) ?? []
  const songs = useWatch({ control: form.control, name: 'songs' }) ?? []
  const packages = useWatch({ control: form.control, name: 'packages' }) ?? []
  const addons = useWatch({ control: form.control, name: 'addons' }) ?? []
  const contacts = useWatch({ control: form.control, name: 'contacts' }) ?? []

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.currentTarget
    const file = input.files?.[0]
    if (!file) return

    const currentMedia = form.getValues('media') || []
    const imageCount = currentMedia.filter(
      (media) => media.mediaType === 'image'
    ).length
    if (imageCount >= 3) {
      toast.error('تم الوصول للحد الأقصى (3 صور)')
      input.value = ''
      return
    }

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!validTypes.includes(file.type)) {
      toast.error('نوع الملف غير صحيح. الأنواع المدعومة: JPEG, PNG, WebP')
      input.value = ''
      return
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024
    if (file.size > maxSize) {
      toast.error('حجم الملف كبير جدًا. الحد الأقصى 5 ميجابايت')
      input.value = ''
      return
    }

    try {
      setUploadingImage(true)
      const result = await uploadMediaMutation.mutateAsync(file)

      form.setValue(
        'media',
        [...currentMedia, { mediaUrl: result.mediaUrl, mediaType: 'image' }],
        { shouldDirty: true }
      )

      toast.success('تم رفع الصورة بنجاح')
    } catch (error) {
      toast.error(`فشل رفع الصورة: ${getErrorMessage(error)}`)
    } finally {
      setUploadingImage(false)
      input.value = ''
    }
  }

  const removeMedia = (index: number) => {
    const currentMedia = form.getValues('media') || []
    form.setValue(
      'media',
      currentMedia.filter((_, i) => i !== index),
      { shouldDirty: true }
    )
  }

  const addSong = () => {
    const currentSongs = form.getValues('songs') || []
    form.setValue('songs', [...currentSongs, { title: '' }], {
      shouldDirty: true,
    })
  }

  const removeSong = (index: number) => {
    const currentSongs = form.getValues('songs') || []
    form.setValue(
      'songs',
      currentSongs.filter((_, i) => i !== index),
      { shouldDirty: true }
    )
  }

  const addPackage = () => {
    const currentPackages = form.getValues('packages') || []
    form.setValue(
      'packages',
      [
        ...currentPackages,
        {
          name: '',
          description: '',
          price: '',
          durationMinutes: '60',
          includedSongsCount: '0',
        },
      ],
      { shouldDirty: true }
    )
  }

  const removePackage = (index: number) => {
    const currentPackages = form.getValues('packages') || []
    form.setValue(
      'packages',
      currentPackages.filter((_, i) => i !== index),
      { shouldDirty: true }
    )
  }

  const addAddon = () => {
    const currentAddons = form.getValues('addons') || []
    form.setValue(
      'addons',
      [...currentAddons, { name: '', description: '', price: '' }],
      { shouldDirty: true }
    )
  }

  const removeAddon = (index: number) => {
    const currentAddons = form.getValues('addons') || []
    form.setValue(
      'addons',
      currentAddons.filter((_, i) => i !== index),
      { shouldDirty: true }
    )
  }

  const addContact = () => {
    const currentContacts = form.getValues('contacts') || []
    form.setValue(
      'contacts',
      [...currentContacts, { contactType: '', contactValue: '' }],
      { shouldDirty: true }
    )
  }

  const removeContact = (index: number) => {
    const currentContacts = form.getValues('contacts') || []
    form.setValue(
      'contacts',
      currentContacts.filter((_, i) => i !== index),
      { shouldDirty: true }
    )
  }

  const handleFormSubmit = async (values: BandFormValues) => {
    let properties: Record<string, unknown> | undefined
    if (values.properties?.trim()) {
      try {
        const parsed: unknown = JSON.parse(values.properties)
        if (!isJsonObject(parsed)) {
          form.setError('properties', {
            message: 'يجب إدخال كائن JSON وليس مصفوفة أو قيمة أخرى',
          })
          return
        }
        properties = parsed
      } catch {
        form.setError('properties', { message: 'تنسيق JSON غير صحيح' })
        return
      }
    }

    const input: BandInput = {
      ...values,
      basePrice: values.basePrice ? Number(values.basePrice) : undefined,
      memberCount: values.memberCount ? Number(values.memberCount) : undefined,
      properties,
      packages: values.packages?.map((item) => ({
        ...item,
        price: Number(item.price),
        durationMinutes: Number(item.durationMinutes),
        includedSongsCount: Number(item.includedSongsCount),
      })),
      addons: values.addons?.map((item) => ({
        ...item,
        price: Number(item.price),
      })),
    }

    await onSubmit(input, {
      properties: Boolean(dirtyFields.properties),
      media: Boolean(dirtyFields.media),
      songs: Boolean(dirtyFields.songs),
      packages: Boolean(dirtyFields.packages),
      addons: Boolean(dirtyFields.addons),
      contacts: Boolean(dirtyFields.contacts),
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className='space-y-6'
      >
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
                    <Input
                      {...field}
                      placeholder='مثال: فرقة موسيقية، DJ، إلخ'
                    />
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
                    <Input
                      type='number'
                      {...field}
                      placeholder='0'
                      min='0'
                      step='0.01'
                    />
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
                    <Input
                      type='number'
                      {...field}
                      placeholder='0'
                      min='1'
                      max='100'
                    />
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
                  <Textarea
                    {...field}
                    placeholder='{"key": "value"}'
                    rows={3}
                  />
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
                disabled={
                  uploadingImage ||
                  media.filter((item) => item.mediaType === 'image').length >= 3
                }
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
            الحد الأقصى: 3 صور و 1 فيديو. الصور المدعومة: JPEG, PNG, WebP. الحد
            الأقصى للملف: 5 ميجابايت
          </FormDescription>

          {media.length ? (
            <div className='grid grid-cols-2 gap-4 md:grid-cols-3'>
              {media.map((media, index) => (
                <div key={index} className='relative rounded-lg border p-2'>
                  {media.mediaType === 'image' ? (
                    <img
                      src={media.mediaUrl}
                      alt={`صورة ${index + 1}`}
                      className='h-32 w-full rounded object-cover'
                    />
                  ) : (
                    <div className='flex h-32 items-center justify-center rounded bg-muted'>
                      <span className='text-sm text-muted-foreground'>
                        فيديو
                      </span>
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
            <p className='text-sm text-muted-foreground'>
              لا توجد صور أو فيديوهات بعد
            </p>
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

          {songs.length ? (
            <div className='space-y-2'>
              {songs.map((_, index) => (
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
            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={addPackage}
            >
              <Plus className='mr-2 size-4' />
              إضافة باقة
            </Button>
          </div>

          {packages.length ? (
            <div className='space-y-4'>
              {packages.map((_, index) => (
                <div key={index} className='space-y-3 rounded-lg border p-4'>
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
                          <Textarea
                            {...field}
                            placeholder='وصف الباقة'
                            rows={2}
                          />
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
                            <Input
                              type='number'
                              {...field}
                              min='0'
                              step='0.01'
                            />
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
            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={addAddon}
            >
              <Plus className='mr-2 size-4' />
              إضافة خدمة
            </Button>
          </div>

          {addons.length ? (
            <div className='space-y-3'>
              {addons.map((_, index) => (
                <div key={index} className='space-y-3 rounded-lg border p-4'>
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
                            <Input
                              type='number'
                              {...field}
                              min='0'
                              step='0.01'
                            />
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
                          <Textarea
                            {...field}
                            placeholder='وصف الخدمة'
                            rows={2}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              ))}
            </div>
          ) : (
            <p className='text-sm text-muted-foreground'>
              لا توجد خدمات إضافية بعد
            </p>
          )}
        </div>

        {/* Contacts Section */}
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <h3 className='text-lg font-semibold'>معلومات التواصل</h3>
            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={addContact}
            >
              <Plus className='mr-2 size-4' />
              إضافة وسيلة تواصل
            </Button>
          </div>

          {contacts.length ? (
            <div className='space-y-2'>
              {contacts.map((_, index) => (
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
                              <SelectItem value='email'>
                                بريد إلكتروني
                              </SelectItem>
                              <SelectItem value='whatsapp'>واتساب</SelectItem>
                              <SelectItem value='instagram'>
                                إنستغرام
                              </SelectItem>
                              <SelectItem value='twitter'>تويتر</SelectItem>
                              <SelectItem value='website'>
                                موقع إلكتروني
                              </SelectItem>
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
            <p className='text-sm text-muted-foreground'>
              لا توجد وسائل تواصل بعد
            </p>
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
