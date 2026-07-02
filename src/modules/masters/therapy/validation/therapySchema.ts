import * as Yup from 'yup'
import { THERAPY_FIELDS } from '../constants/fields.constant'
import { OTHER } from '@/shared/constants/common.constant'

export const stepSchemas = [
  Yup.object().shape({
    [THERAPY_FIELDS.TaxonomyCode.name]: Yup.object({
      value: Yup.string().required(),
      label: Yup.string().required(),
    })
      .nullable()
      .required(THERAPY_FIELDS.TaxonomyCode.validationMsg),

    [THERAPY_FIELDS.TaxonomyCodeOther.name]: Yup.string().when(
      [THERAPY_FIELDS.TaxonomyCode.name],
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
    THERAPY_FIELDS.TaxonomyCode.name,
    THERAPY_FIELDS.TaxonomyCodeOther.name,
    THERAPY_FIELDS.NAME.name,
    THERAPY_FIELDS.DESCRIPTION.name,
    THERAPY_FIELDS.IS_ACTIVE.name,
  ],
]
