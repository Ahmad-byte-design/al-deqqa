import { Image } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'

export function MediaTab() {
  return (
    <EmptyState
      icon={Image}
      title='وسائط الفرقة'
      description='سيتم إضافة إدارة الوسائط قريباً'
    />
  )
}
