import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { StatCard } from './components/stat-card'
import { LatestBookings } from './components/latest-bookings'
import {
  useDashboardBookingsQuery,
  useDashboardUsersQuery,
  useDashboardBandsQuery,
} from './api/hooks'
import { CalendarDays, Users, Music } from 'lucide-react'
import { getErrorMessage } from '@/lib/api/errors'
import { AxiosError } from 'axios'

export function Dashboard() {
  const bookingsQuery = useDashboardBookingsQuery()
  const usersQuery = useDashboardUsersQuery()
  const bandsQuery = useDashboardBandsQuery()

  const getDisplayErrorMessage = (error: unknown): string => {
    // Check for 403 permission error
    if (error instanceof AxiosError && error.response?.status === 403) {
      return 'ليس لديك صلاحية لعرض هذه البيانات'
    }
    
    return getErrorMessage(error)
  }

  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>نظرة عامة</h1>
          <p className='text-muted-foreground'>
            مرحباً بك في لوحة تحكم منصة علدقة
          </p>
        </div>

        {/* Statistics Cards */}
        <div className='mb-6 grid gap-4 md:grid-cols-3'>
          <StatCard
            title='إجمالي الحجوزات'
            value={bookingsQuery.data?.total}
            icon={CalendarDays}
            isLoading={bookingsQuery.isLoading}
            isError={bookingsQuery.isError}
            errorMessage={getDisplayErrorMessage(bookingsQuery.error)}
            onRetry={() => bookingsQuery.refetch()}
          />
          <StatCard
            title='إجمالي المستخدمين'
            value={usersQuery.data?.total}
            icon={Users}
            isLoading={usersQuery.isLoading}
            isError={usersQuery.isError}
            errorMessage={getDisplayErrorMessage(usersQuery.error)}
            onRetry={() => usersQuery.refetch()}
          />
          <StatCard
            title='إجمالي الفرق الموسيقية'
            value={bandsQuery.data?.length}
            icon={Music}
            isLoading={bandsQuery.isLoading}
            isError={bandsQuery.isError}
            errorMessage={getDisplayErrorMessage(bandsQuery.error)}
            onRetry={() => bandsQuery.refetch()}
          />
        </div>

        {/* Latest Bookings */}
        <LatestBookings
          bookings={bookingsQuery.data?.items}
          isLoading={bookingsQuery.isLoading}
          isError={bookingsQuery.isError}
          errorMessage={getDisplayErrorMessage(bookingsQuery.error)}
          onRetry={() => bookingsQuery.refetch()}
        />
      </Main>
    </>
  )
}
