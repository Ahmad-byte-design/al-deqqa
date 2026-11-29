// BLOCKED-BY-BACKEND: the contract has no create-band endpoint nor update/delete for band core data; only /admin/bands (list), /admin/bands/{id}/status and band content (packages, addons, media).

import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { EmptyState } from '@/components/empty-state'
import { Music } from 'lucide-react'

export function Bands() {
  return (
    <>
      <Header>
        <Search />
        <ThemeSwitch />
        <ProfileDropdown />
      </Header>

      <Main>
        <div className='mb-6 flex flex-col gap-2'>
          <h1 className='text-2xl font-bold tracking-tight'>الفرق</h1>
          <p className='text-muted-foreground'>
            إدارة الفرق الفنية والباقات والإضافات
          </p>
        </div>

        <EmptyState
          icon={Music}
          title='قيد التطوير'
          description='سيتم إضافة قائمة الفرق قريباً'
        />
      </Main>
    </>
  )
}
