import DashboardIcon from '@/assets/svgComponents/DashboardSvg'

export interface SidebarItem {
  label: string
  key: string
  icon: React.FC<{ width: number; height: number; fill: string; className?: string }>
  path: string
  permissions?: boolean
}

export const sidebarItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    key: 'dashboard',
    icon: DashboardIcon,
    path: '/dashboard',
    permissions: true,
  },
]
