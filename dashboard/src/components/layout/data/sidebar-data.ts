import {
  CalendarCheck,
  Music,
  Users,
  Wallet,
  LayoutDashboard,
  Settings,
} from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  teams: [],

  navGroups: [
    {
      title: 'الرئيسية',
      items: [
        { title: 'نظرة عامة', url: '/', icon: LayoutDashboard },
        { title: 'الفرق', url: '/bands', icon: Music },
        { title: 'الحجوزات', url: '/bookings', icon: CalendarCheck },
        { title: 'العملاء', url: '/customers', icon: Users },
        { title: 'المستخدمون', url: '/users', icon: Users },
        { title: 'المدفوعات', url: '/payments', icon: Wallet },
        { title: 'الإعدادات', url: '/settings', icon: Settings },
      ],
    },
  ],
}
