// BLOCKED-BY-BACKEND: the contract has no admin list endpoint for payments. See docs/band-booking-api-bands-updated.yaml.

import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { EmptyState } from '@/components/empty-state'
import { Wallet } from 'lucide-react'

export function Payments() {
  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>المدفوعات</h1>
          <p className='text-muted-foreground'>
            متابعة المدفوعات والمعاملات المالية
          </p>
        </div>

        <EmptyState
          icon={Wallet}
          title='قيد التطوير'
          description='سيتم إضافة قائمة المدفوعات قريباً'
        />
      </Main>
    </>
  )
}
