import { DASHBOARD_PERMISSION } from '@/modules/dashboard/constants/permission.constant'
import { MASTER_LOCATION_PERMISSION } from '@/modules/masters/masterLocation/constants/permission.constant'
import { MASTER_ROLE_PERMISSION } from '@/modules/masters/masterRole/constants/permission.constant'
import { MASTER_THERAPY_PERMISSION } from '@/modules/masters/masterTherapy/constants/permission.constant'
import { MASTER_THERAPY_ROOMS_PERMISSION } from '@/modules/masters/masterTherapyRooms/constants/permission.constant'

export const PERMISSIONS = {
  DASHBOARD: DASHBOARD_PERMISSION,
  MASTER_LOCATION: MASTER_LOCATION_PERMISSION,
  MASTER_THERAPY: MASTER_THERAPY_PERMISSION,
  MASTER_THERAPY_ROOMS: MASTER_THERAPY_ROOMS_PERMISSION,
  MASTER_ROLE: MASTER_ROLE_PERMISSION,
} as const

type ValueOf<T> = T[keyof T]
export type PermissionsType = typeof PERMISSIONS
type ModulePermissions = PermissionsType[keyof PermissionsType]
export type ModuleType = ModulePermissions['module']
type ExtractScreens<T> = T extends { screens: infer S } ? ValueOf<S> : never
type ScreenPermissions = ExtractScreens<ModulePermissions>
export type ScreenType = ScreenPermissions['key']
type ExtractActions<T> = T extends { actions: infer A } ? ValueOf<A> : never
type ActionPermissions = ExtractActions<ScreenPermissions>
export type ActionType = ActionPermissions['key']
