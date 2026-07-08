import DashboardIcon from '@/assets/svgComponents/DashboardSvg'
import { ROUTES } from '@/routes/route.constant'
import { type ModuleType } from '@/shared'
import PERMISSIONS from '@/shared/constants/permissions'

interface BaseSidebarItem {
  label: string
  key: string
  icon: React.FC<{ width: number; height: number; fill: string; className?: string }>
}
export interface SidebarChildItem extends BaseSidebarItem {
  path: string
  permissions: ModuleType
}
export interface SidebarItem extends BaseSidebarItem {
  path?: string
  permissions?: ModuleType
  children?: SidebarChildItem[] | []
}

export const sidebarItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    key: 'dashboard',
    icon: DashboardIcon,
    path: ROUTES.DASHBOARD.path,
    permissions: PERMISSIONS.DASHBOARD.module,
  },
  {
    label: 'Masters',
    key: 'master',
    icon: DashboardIcon,
    children: [
      {
        label: 'Master Location',
        key: 'master-location',
        icon: DashboardIcon,
        path: ROUTES.MASTERS.LOCATION.LIST.path,
        permissions: PERMISSIONS.MASTER_LOCATION.module,
      },
      {
        label: 'Master Therapy',
        key: 'master-therapy',
        icon: DashboardIcon,
        path: ROUTES.MASTERS.THERAPY.LIST.path,
        permissions: PERMISSIONS.MASTER_THERAPY.module,
      },
      {
        label: 'Master Therapy Rooms',
        key: 'master-therapy-rooms',
        icon: DashboardIcon,
        path: ROUTES.MASTERS.THERAPY_ROOMS.LIST.path,
        permissions: PERMISSIONS.MASTER_THERAPY_ROOMS.module,
      },
      {
        label: 'Master Role',
        key: 'master-role',
        icon: DashboardIcon,
        path: ROUTES.MASTERS.ROLE.LIST.path,
        permissions: PERMISSIONS.MASTER_ROLE.module,
      },
    ],
  },
]
