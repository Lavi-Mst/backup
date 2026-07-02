import * as Yup from 'yup'
import { THERAPY_ROOM_FIELDS } from '../constants/fields.constant'

export const stepSchemas = [
  Yup.object().shape({
    [THERAPY_ROOM_FIELDS.NAME.name]: Yup.string().required(
      THERAPY_ROOM_FIELDS.NAME.validationMsg,
    ),
    [THERAPY_ROOM_FIELDS.CAPACITY.name]: Yup.string().required(
      THERAPY_ROOM_FIELDS.CAPACITY.validationMsg,
    ),
    [THERAPY_ROOM_FIELDS.DESCRIPTION.name]: Yup.string().nullable(),

    [THERAPY_ROOM_FIELDS.IS_ACTIVE.name]: Yup.boolean().nullable(),
  }),
]

export const stepFields = [
  [
    THERAPY_ROOM_FIELDS.NAME.name,
    THERAPY_ROOM_FIELDS.CAPACITY.name,
    THERAPY_ROOM_FIELDS.DESCRIPTION.name,
    THERAPY_ROOM_FIELDS.IS_ACTIVE.name,
  ],
]
