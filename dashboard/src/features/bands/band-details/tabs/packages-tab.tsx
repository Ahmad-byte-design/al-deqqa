import { Package } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'

export function PackagesTab() {
  return (
    <EmptyState
      icon={Package}
      title='باقات الفرقة'
      description='سيتم إضافة إدارة الباقات قريباً'
    />
  )
}
