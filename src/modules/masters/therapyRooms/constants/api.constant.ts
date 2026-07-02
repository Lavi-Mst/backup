import { BASE_AGENCY_URL } from '@/shared/constants/common.constant'

const Module = `therapyRoom`

export const MASTER_THERAPY_ROOMS_API = {
  GET_ALL_THERAPY_ROOMS: `${BASE_AGENCY_URL}/${Module}/getAllTherapyRooms`,
  CREATE_UPDATE_THERAPY: `${BASE_AGENCY_URL}/${Module}/therapyRoomCreateUpdate`,
  GET_THERAPY_BY_ID: `${BASE_AGENCY_URL}/${Module}/getTherapyRoomById`,
  ARCHIVE_UNARCHIVE_THERAPY: `${BASE_AGENCY_URL}/${Module}/archiveUnarchiveTherapyRoom`,
}
