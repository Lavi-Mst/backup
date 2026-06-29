import type {
  PermissionModuleI,
  RolesI,
} from '@/modules/masters/masterRole/types/role.type'

export type roleActionType = 'module' | 'screen' | 'action'
export interface PermissionsSelectorPropsI {
  isEdit?: boolean
  title?: string
  value?: string[]
  onChange?: (arg: string[]) => void
  error?: string | string[]
  allPermissionList: PermissionModuleI[]
  roleData?: RolesI | null
}
export interface RoleFormValuesI {
  actions: string[]
}
