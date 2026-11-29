import { EmptyState } from '@/components/empty-state'
import { Package } from 'lucide-react'

export function PackagesTab() {
  return (
    <EmptyState
      icon={Package}
      title='باقات الفرقة'
      description='سيتم إضافة إدارة الباقات قريباً'
    />
  )
}
