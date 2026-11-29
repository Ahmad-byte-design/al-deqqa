import { EmptyState } from '@/components/empty-state'
import { Plus } from 'lucide-react'

export function AddonsTab() {
  return (
    <EmptyState
      icon={Plus}
      title='إضافات الفرقة'
      description='سيتم إضافة إدارة الإضافات قريباً'
    />
  )
}
