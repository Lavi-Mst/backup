import { BASE_AGENCY_URL } from '@/shared/constants/common.constant'



export const APP_API = {
  EXISTING_SEARCH: `${BASE_AGENCY_URL}/superAdminUserLogin`,
  GET_ALL_DROP_DOWN_LIST: `${BASE_AGENCY_URL}/getDropdownListByAgency`,
} as const
