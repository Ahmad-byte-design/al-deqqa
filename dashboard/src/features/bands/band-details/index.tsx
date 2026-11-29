import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PackagesTab } from './tabs/packages-tab'
import { AddonsTab } from './tabs/addons-tab'
import { MediaTab } from './tabs/media-tab'
import { SongsTab } from './tabs/songs-tab'
import { ReviewsTab } from './tabs/reviews-tab'

export function BandDetails() {
  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6'>
          <Button variant='ghost' size='sm' asChild className='mb-4'>
            <Link to='/bands'>
              <ArrowRight className='size-4' />
              الرجوع إلى الفرق
            </Link>
          </Button>

          <div className='mb-4 flex flex-col gap-2'>
            <h1 className='text-2xl font-bold tracking-tight'>
              تفاصيل الفرقة
            </h1>
            <p className='text-muted-foreground'>
              إدارة محتوى الفرقة والباقات والإضافات
            </p>
          </div>

          <Tabs defaultValue='packages' className='w-full'>
            <TabsList>
              <TabsTrigger value='packages'>الباقات</TabsTrigger>
              <TabsTrigger value='addons'>الإضافات</TabsTrigger>
              <TabsTrigger value='media'>الوسائط</TabsTrigger>
              <TabsTrigger value='songs'>الأغاني</TabsTrigger>
              <TabsTrigger value='reviews'>التقييمات</TabsTrigger>
            </TabsList>

            <TabsContent value='packages' className='mt-6'>
              <PackagesTab />
            </TabsContent>
            <TabsContent value='addons' className='mt-6'>
              <AddonsTab />
            </TabsContent>
            <TabsContent value='media' className='mt-6'>
              <MediaTab />
            </TabsContent>
            <TabsContent value='songs' className='mt-6'>
              <SongsTab />
            </TabsContent>
            <TabsContent value='reviews' className='mt-6'>
              <ReviewsTab />
            </TabsContent>
          </Tabs>
        </div>
      </Main>
    </>
  )
}
