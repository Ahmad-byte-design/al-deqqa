import { Plus } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'

export function AddonsTab() {
  return (
    <EmptyState
      icon={Plus}
      title='إضافات الفرقة'
      description='سيتم إضافة إدارة الإضافات قريباً'
    />
  )
}
