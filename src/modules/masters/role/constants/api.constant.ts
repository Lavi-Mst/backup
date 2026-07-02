import {
  BASE_AGENCY_PERMISSION,
  BASE_SUPER_ADMIN_PERMISSION,
} from '@/shared/constants/common.constant'

const Module = `role`

export const MASTER_ROLES_API = {
  GET_ALL_ROLES: `${BASE_AGENCY_PERMISSION}/${Module}/getAll`,
  CREATE_ROLE: `${BASE_AGENCY_PERMISSION}/${Module}/createRoleWithActions`,
  UPDATE_ROLE: `${BASE_AGENCY_PERMISSION}/roleAction/updateRolePermissions`,
  GET_ROLE_BY_ID: `${BASE_AGENCY_PERMISSION}/${Module}/getById`,
  ARCHIVE_UNARCHIVE_ROLE: `${BASE_AGENCY_PERMISSION}/therapy/archiveUnarchiveTherapy`,
  GET_ALL_PERMISSION_LIST: `${BASE_SUPER_ADMIN_PERMISSION}/roleAction/getGlobalAgencyRolePermissionsJson`,
}
