import DashboardIcon from '@/assets/svgComponents/DashboardSvg'
import ManageAgencyIcon from '@/assets/svgComponents/ManageAgencySvg'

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
  {
    label: 'Manage Agency',
    key: 'agency',
    icon: ManageAgencyIcon,
    path: '/manage-agency',
    permissions: true,
  },
]
