import type { PaginationI } from '@/shared'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'

export interface MasterTherapyRoomsStateI {
  therapyRoomList: TherapyRoomsListResponse | null
  loading: boolean
  hasFetched: boolean
  error: string | null
}

export interface TherapyRoomsListResponse {
  pagination: PaginationI
  data: TherapyRoomsI[]
}

export interface TherapyRoomsI {
  [THERAPY_ROOM_FIELDS.ID.name]?: string
  [THERAPY_ROOM_FIELDS.NAME.name]: string
  [THERAPY_ROOM_FIELDS.CAPACITY.name]: number | null
  [THERAPY_ROOM_FIELDS.DESCRIPTION.name]: string
  [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]: boolean
  [THERAPY_ROOM_FIELDS.IS_ARCHIVED.name]?: boolean
}

export const initialValues: TherapyRoomsI = {
  [THERAPY_ROOM_FIELDS.NAME.name]: '',
  [THERAPY_ROOM_FIELDS.CAPACITY.name]: null,
  [THERAPY_ROOM_FIELDS.DESCRIPTION.name]: '',
  [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]: true,
}

export type GetTherapyRoomListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}

export interface TherapyInformationProps {
  onNext?: () => void
}
