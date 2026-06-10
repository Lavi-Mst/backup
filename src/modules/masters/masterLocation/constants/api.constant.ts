import { BASE_AGENCY_URL } from '@/shared/constants/common.constant'

export const MASTER_LOCATION_API = {
  GET_ALL_LOCATIONS: `${BASE_AGENCY_URL}/location/getAllLocations`,
  ARCHIVE_UNARCHIVE_LOCATION: `${BASE_AGENCY_URL}/location/archiveUnarchiveLocation`,
  CREATE_UPDATE_LOCATIONS: `${BASE_AGENCY_URL}/location/locationCreateUpdate`,
  GET_LOCATION_BY_ID: `${BASE_AGENCY_URL}/location/getLocationById`,
  GET_ALL_DROP_DOWN_LIST: `${BASE_AGENCY_URL}/getDropdownListByAgency`,
}
