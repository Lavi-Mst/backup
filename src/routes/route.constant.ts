import {
  PERMISSIONS,
  type ModuleType,
  type ScreenType,
} from '@/shared/constants/permission.constant'
export interface AppRoute {
  path: string
  element: React.ComponentType
  isPrivate: boolean
  permissions?: {
    module: ModuleType
    screen: ScreenType
  }
}

export const ROUTES = {
  LOGIN: {
    path: '/login',
    isPrivate: false,
  },
  REST_PASSWORD: {
    path: '/reset-password',
    isPrivate: false,
  },
  DASHBOARD: {
    path: '/dashboard',
    isPrivate: true,
    permissions: {
      module: PERMISSIONS.DASHBOARD.MODULE,
      screen: PERMISSIONS.DASHBOARD.SCREEN.DASHBOARD,
    },
  },
} as const
