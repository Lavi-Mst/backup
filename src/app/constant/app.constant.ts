import { BASE_AGENCY_URL } from '@/shared'

export const APP_API = {
  EXISTING_SEARCH: `${BASE_AGENCY_URL}/support/existCheck`,
  GET_ALL_DROP_DOWN_LIST: `${BASE_AGENCY_URL}/getDropdownListByAgency`,
} as const
