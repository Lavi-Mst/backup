import * as Yup from 'yup'
import { THERAPY_FIELDS } from '../constants/fields.constant'
import { OTHER } from '@/shared'

export const stepSchemas = [
  Yup.object().shape({
    [THERAPY_FIELDS.TAXONOMY_CODE_ID.name]: Yup.object({
      value: Yup.string().required(),
      label: Yup.string().required(),
    })
      .nullable()
      .required(THERAPY_FIELDS.TAXONOMY_CODE_ID.validationMsg),

    [THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name]: Yup.string().when(
      [THERAPY_FIELDS.TAXONOMY_CODE_ID.name],
      ([taxonomyCodeId], schema) => {
        const isOther = taxonomyCodeId?.label?.trim()?.toLowerCase()?.includes(OTHER)

        return isOther
          ? schema.required(THERAPY_FIELDS.NAME.validationMsg)
          : schema.notRequired()
      },
    ),
    [THERAPY_FIELDS.NAME.name]: Yup.string().required(THERAPY_FIELDS.NAME.validationMsg),
    [THERAPY_FIELDS.DESCRIPTION.name]: Yup.string().nullable(),
    [THERAPY_FIELDS.IS_ACTIVE.name]: Yup.boolean().nullable(),
  }),
]

export const stepFields = [
  [
    THERAPY_FIELDS.TAXONOMY_CODE_ID.name,
    THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name,
    THERAPY_FIELDS.NAME.name,
    THERAPY_FIELDS.DESCRIPTION.name,
    THERAPY_FIELDS.IS_ACTIVE.name,
  ],
]
