 import { CalendarCheck, Music, Users, Wallet, LayoutDashboard, Settings } from 'lucide-react'
import { type SidebarData } from '../types'
import { Command } from '@/components/ui/command';

export const sidebarData: SidebarData = {
  user: {
    name: 'satnaing',
    email: 'satnaingdev@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'علدقة',
      logo: Command,
      plan: '',
    },
  ],

navGroups: [
  {
    title: 'الرئيسية',
    items: [
      { title: 'نظرة عامة', url: '/', icon: LayoutDashboard },
      { title: 'الحجوزات', url: '/tasks', icon: CalendarCheck },
      { title: 'الفرق', url: '/apps', icon: Music },
      { title: 'العملاء', url: '/users', icon: Users },
      { title: 'المدفوعات', url: '/', icon: Wallet },
      { title: 'الإعدادات', url: '/settings', icon: Settings },
    ],
  },
],
}
