import { EmptyState } from '@/components/empty-state'
import { Image } from 'lucide-react'

export function MediaTab() {
  return (
    <EmptyState
      icon={Image}
      title='وسائط الفرقة'
      description='سيتم إضافة إدارة الوسائط قريباً'
    />
  )
}
