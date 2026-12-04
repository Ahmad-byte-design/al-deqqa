import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { BookingsList } from './components/bookings-list'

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

        <BookingsList />
      </Main>
    </>
  )
}
