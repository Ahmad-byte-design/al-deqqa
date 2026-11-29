import { Star } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'

export function ReviewsTab() {
  return (
    <EmptyState
      icon={Star}
      title='تقييمات الفرقة'
      description='سيتم إضافة عرض التقييمات قريباً'
    />
  )
}
