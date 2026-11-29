import { EmptyState } from '@/components/empty-state'
import { MusicIcon } from 'lucide-react'

export function SongsTab() {
  return (
    <EmptyState
      icon={MusicIcon}
      title='أغاني الفرقة'
      description='سيتم إضافة إدارة الأغاني قريباً'
    />
  )
}
