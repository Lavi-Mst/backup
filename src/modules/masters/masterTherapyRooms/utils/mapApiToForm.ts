import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'
import type { TherapyRoomsI } from '../types/therapyRooms.type'

export const mapApiToForm = (
  data: TherapyRoomsI,
  currentValues?: TherapyRoomsI,
): TherapyRoomsI => ({
  [THERAPY_ROOM_FIELDS.CAPACITY.name]:
    data[THERAPY_ROOM_FIELDS.CAPACITY.name] ??
    currentValues?.[THERAPY_ROOM_FIELDS.CAPACITY.name] ??
    null,
  [THERAPY_ROOM_FIELDS.DESCRIPTION.name]:
    data[THERAPY_ROOM_FIELDS.DESCRIPTION.name] ??
    currentValues?.[THERAPY_ROOM_FIELDS.DESCRIPTION.name] ??
    '',
  [THERAPY_ROOM_FIELDS.NAME.name]:
    data[THERAPY_ROOM_FIELDS.NAME.name] ??
    currentValues?.[THERAPY_ROOM_FIELDS.NAME.name] ??
    '',
  [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]:
    data[THERAPY_ROOM_FIELDS.IS_ACTIVE.name] ??
    currentValues?.[THERAPY_ROOM_FIELDS.IS_ACTIVE.name] ??
    '',
})
