import DashboardIcon from '@/assets/svgComponents/DashboardSvg'
import { PERMISSIONS } from '@/shared/constants/permission.constant'

export interface SidebarItem {
  label: string
  key: string
  icon: React.FC<{ width: number; height: number; fill: string; className?: string }>
  path: string
  permissions: string
}

export const sidebarItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    key: 'dashboard',
    icon: DashboardIcon,
    path: '/dashboard',
    permissions: PERMISSIONS.DASHBOARD.MODULE,
  },
]
