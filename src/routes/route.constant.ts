import {
  PERMISSIONS,
  type ActionType,
  type ModuleType,
  type ScreenType,
} from '@/shared/constants/permissions'

export interface AppRoute {
  path: string
  element: React.ComponentType
  isPrivate: boolean
  permissions?: {
    module: ModuleType
    screen: ScreenType
    action: ActionType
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
      module: PERMISSIONS.DASHBOARD.module,
      screen: PERMISSIONS.DASHBOARD.screens.DASHBOARD.key,
      action: PERMISSIONS.DASHBOARD.screens.DASHBOARD.actions.VIEW.key,
    },
  },
  MASTER_LOCATION: {
    path: '/master-location',
    isPrivate: true,
    permissions: {
      module: PERMISSIONS.MASTER_LOCATION.module,
      screen: PERMISSIONS.MASTER_LOCATION.screens.LIST.key,
      action: PERMISSIONS.MASTER_LOCATION.screens.LIST.actions.VIEW.key,
    },
  },
  MASTER_LOCATION_ADD: {
    path: '/master-location/add',
    isPrivate: true,
    permissions: {
      module: PERMISSIONS.MASTER_LOCATION.module,
      screen: PERMISSIONS.MASTER_LOCATION.screens.ADD.key,
      action: PERMISSIONS.MASTER_LOCATION.screens.ADD.actions.VIEW.key,
    },
  },
  MASTER_LOCATION_UPDATE: {
    path: '/master-location/update/:id',
    isPrivate: true,
    permissions: {
      module: PERMISSIONS.MASTER_LOCATION.module,
      screen: PERMISSIONS.MASTER_LOCATION.screens.EDIT.key,
      action: PERMISSIONS.MASTER_LOCATION.screens.EDIT.actions.VIEW.key,
    },
  },
} as const
