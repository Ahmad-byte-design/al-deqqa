import { Users } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

export function Customers() {
  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>العملاء</h1>
          <p className='text-muted-foreground'>
            إدارة حسابات العملاء والمستخدمين
          </p>
        </div>

        <EmptyState
          icon={Users}
          title='قيد التطوير'
          description='سيتم إضافة قائمة العملاء قريباً'
        />
      </Main>
    </>
  )
}
