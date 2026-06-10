import { BASE_AGENCY_URL } from '@/shared/constants/common.constant'

export const MASTER_THERAPY_API = {
  GET_ALL_THERAPY: `${BASE_AGENCY_URL}/therapy/getAllTherapies`,
  CREATE_UPDATE_THERAPY: `${BASE_AGENCY_URL}/therapy/therapyCreateUpdate`,
  GET_THERAPY_BY_ID: `${BASE_AGENCY_URL}/location/getTherapyById`,
  ARCHIVE_UNARCHIVE_THERAPY: `${BASE_AGENCY_URL}/therapy/archiveUnarchiveTherapy`,
  GET_ALL_DROP_DOWN_LIST: `${BASE_AGENCY_URL}/getDropdownListByAgency`,
}
