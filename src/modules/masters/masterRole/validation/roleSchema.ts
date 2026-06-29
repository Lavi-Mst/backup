import * as Yup from 'yup'
import { ROLE_FIELDS } from '../constants/fields.constant'

export const stepSchemas = [
  Yup.object().shape({
    [ROLE_FIELDS.NAME.name]: Yup.string().required(ROLE_FIELDS.NAME.validationMsg),
    [ROLE_FIELDS.DESCRIPTION.name]: Yup.string().nullable(),
    [ROLE_FIELDS.IS_ACTIVE.name]: Yup.boolean().nullable(),
    [ROLE_FIELDS.ACTIONS.name]: Yup.array()
      .of(Yup.string())
      .min(1, 'Please select at least one permission')
      .required('Please select at least one permission'),
  }),
]

export const stepFields = [
  [
    ROLE_FIELDS.NAME.name,
    ROLE_FIELDS.DESCRIPTION.name,
    ROLE_FIELDS.IS_ACTIVE.name,
    ROLE_FIELDS.ACTIONS.name,
  ],
]
