import DashboardIcon from '@/assets/svgComponents/DashboardSvg'
import { PERMISSIONS, type ModuleType } from '@/shared/constants/permissions'

export interface SidebarItem {
  label: string
  key: string
  icon: React.FC<{ width: number; height: number; fill: string; className?: string }>
  path: string
  permissions: ModuleType
}

export const sidebarItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    key: 'dashboard',
    icon: DashboardIcon,
    path: '/dashboard',
    permissions: PERMISSIONS.DASHBOARD.module,
  },
  {
    label: 'Master Location',
    key: 'master-location',
    icon: DashboardIcon,
    path: '/master-location',
    permissions: PERMISSIONS.MASTER_LOCATION.module,
  },
]
