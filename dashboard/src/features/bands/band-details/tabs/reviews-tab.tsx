import { EmptyState } from '@/components/empty-state'
import { Star } from 'lucide-react'

export function ReviewsTab() {
  return (
    <EmptyState
      icon={Star}
      title='تقييمات الفرقة'
      description='سيتم إضافة عرض التقييمات قريباً'
    />
  )
}
