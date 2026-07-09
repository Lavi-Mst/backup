import type { PaginationI } from '@/shared'
import { ROLE_FIELDS } from '../constants/fields.constant'

export interface RolesStateI {
  roleList: RolesListResponse | null
  permissionListing: PermissionModuleI[] | null
  roleGetById: RolesI | null
  loading: boolean
  hasFetched: boolean
  error: string | null
}

export interface RolesListResponse {
  pagination: PaginationI
  roles: RolesI[]
}

export interface ActionType {
  action: {
    id: string
  }
}

export interface RolesI {
  [ROLE_FIELDS.ID.name]?: string
  [ROLE_FIELDS.NAME.name]: string
  [ROLE_FIELDS.ACTIONS.name]: string[]
  [ROLE_FIELDS.ACTIONS.nameRes]?: ActionType[]
  [ROLE_FIELDS.DESCRIPTION.name]: string
  [ROLE_FIELDS.IS_ACTIVE.name]: boolean
  [ROLE_FIELDS.ARCHIVED.name]?: boolean
}

export const initialValues: RolesI = {
  [ROLE_FIELDS.NAME.name]: '',
  [ROLE_FIELDS.DESCRIPTION.name]: '',
  [ROLE_FIELDS.ACTIONS.name]: [],
  [ROLE_FIELDS.IS_ACTIVE.name]: true,
}

export type GetRolesListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}

export interface PermissionActionI {
  id: string
  name: string
  displayOrder: number
}

export interface PermissionScreenI {
  id: string
  name: string
  displayOrder: number
  actions: PermissionActionI[]
}

export interface PermissionModuleI {
  id: string
  name: string
  displayOrder: number
  screens: PermissionScreenI[]
}

export interface RoleFormProps {
  onNext?: () => void
}
