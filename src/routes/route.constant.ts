import { type ActionType, type ModuleType, type ScreenType } from '@/shared'
import PERMISSIONS from '@/shared/constants/permissions'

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
  MASTERS: {
    LOCATION: {
      LIST: {
        path: '/master-location',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_LOCATION.module,
          screen: PERMISSIONS.MASTER_LOCATION.screens.LIST.key,
          action: PERMISSIONS.MASTER_LOCATION.screens.LIST.actions.VIEW.key,
        },
      },
      ADD: {
        path: '/master-location/add',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_LOCATION.module,
          screen: PERMISSIONS.MASTER_LOCATION.screens.ADD.key,
          action: PERMISSIONS.MASTER_LOCATION.screens.ADD.actions.VIEW.key,
        },
      },
      UPDATE: {
        path: '/master-location/update/:id',
        getPath: (id: string) => `/master-location/update/${id}`,
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_LOCATION.module,
          screen: PERMISSIONS.MASTER_LOCATION.screens.EDIT.key,
          action: PERMISSIONS.MASTER_LOCATION.screens.EDIT.actions.VIEW.key,
        },
      },
    },
    THERAPY: {
      LIST: {
        path: '/master-therapy',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY.module,
          screen: PERMISSIONS.MASTER_THERAPY.screens.LIST.key,
          action: PERMISSIONS.MASTER_THERAPY.screens.LIST.actions.VIEW.key,
        },
      },
      ADD: {
        path: '/master-therapy/add',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY.module,
          screen: PERMISSIONS.MASTER_THERAPY.screens.ADD.key,
          action: PERMISSIONS.MASTER_THERAPY.screens.ADD.actions.VIEW.key,
        },
      },
      UPDATE: {
        path: '/master-therapy/update/:id',
        getPath: (id: string) => `/master-therapy/update/${id}`,
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY.module,
          screen: PERMISSIONS.MASTER_THERAPY.screens.EDIT.key,
          action: PERMISSIONS.MASTER_THERAPY.screens.EDIT.actions.VIEW.key,
        },
      },
    },
    THERAPY_ROOMS: {
      LIST: {
        path: '/master-therapy-rooms',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY_ROOMS.module,
          screen: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.LIST.key,
          action: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.LIST.actions.VIEW.key,
        },
      },
      ADD: {
        path: '/master-therapy-rooms/add',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY_ROOMS.module,
          screen: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.ADD.key,
          action: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.ADD.actions.VIEW.key,
        },
      },
      UPDATE: {
        path: '/master-therapy-rooms/update/:id',
        getPath: (id: string) => `/master-therapy-rooms/update/${id}`,
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_THERAPY_ROOMS.module,
          screen: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.EDIT.key,
          action: PERMISSIONS.MASTER_THERAPY_ROOMS.screens.EDIT.actions.VIEW.key,
        },
      },
    },
    ROLE: {
      LIST: {
        path: '/master-role',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_ROLE.module,
          screen: PERMISSIONS.MASTER_ROLE.screens.LIST.key,
          action: PERMISSIONS.MASTER_ROLE.screens.LIST.actions.VIEW.key,
        },
      },
      ADD: {
        path: '/master-role/add',
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_ROLE.module,
          screen: PERMISSIONS.MASTER_ROLE.screens.ADD.key,
          action: PERMISSIONS.MASTER_ROLE.screens.ADD.actions.VIEW.key,
        },
      },
      UPDATE: {
        path: '/master-role/update/:id',
        getPath: (id: string) => `/master-role/update/${id}`,
        isPrivate: true,
        permissions: {
          module: PERMISSIONS.MASTER_ROLE.module,
          screen: PERMISSIONS.MASTER_ROLE.screens.EDIT.key,
          action: PERMISSIONS.MASTER_ROLE.screens.EDIT.actions.VIEW.key,
        },
      },
    },
  },
} as const
