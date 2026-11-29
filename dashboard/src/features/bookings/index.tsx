// BLOCKED-BY-BACKEND: the contract has no admin list endpoint for bookings (nor approve/reject/complete status change). See docs/band-booking-api-bands-updated.yaml.

import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { EmptyState } from '@/components/empty-state'
import { CalendarCheck } from 'lucide-react'

export function Bookings() {
  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>الحجوزات</h1>
          <p className='text-muted-foreground'>
            إدارة حجوزات العملاء والجدول الزمني
          </p>
        </div>

        <EmptyState
          icon={CalendarCheck}
          title='قيد التطوير'
          description='سيتم إضافة قائمة الحجوزات قريباً'
        />
      </Main>
    </>
  )
}
