import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'

export function Dashboard() {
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
        
        <div className='flex min-h-[400px] items-center justify-center rounded-md border border-dashed'>
          <div className='flex flex-col items-center gap-2 text-center'>
            <p className='text-sm text-muted-foreground'>
              قيد التطوير - سيتم إضافة المحتوى قريباً
            </p>
          </div>
        </div>
      </Main>
    </>
  )
}
