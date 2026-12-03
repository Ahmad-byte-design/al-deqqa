import { MusicIcon } from 'lucide-react'
import { EmptyState } from '@/components/empty-state'

export function SongsTab() {
  return (
    <EmptyState
      icon={MusicIcon}
      title='أغاني الفرقة'
      description='سيتم إضافة إدارة الأغاني قريباً'
    />
  )
}
