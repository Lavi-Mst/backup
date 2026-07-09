import { THERAPY_FIELDS } from '../constants/fields.constant'
import type { FormValues, TherapyI } from '../types/therapy.type'

export const mapApiToForm = (data: TherapyI, currentValues?: FormValues): FormValues => ({
  [THERAPY_FIELDS.TAXONOMY_CODE_ID.name]: data.taxonomyCode
    ? {
        value: data.taxonomyCode.id,
        label: [data.taxonomyCode.code, data.taxonomyCode.title?.replace(/\./g, '')]
          .filter(Boolean)
          .join('-'),
      }
    : (currentValues?.taxonomyCodeId ?? null),
  [THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name]:
    data?.[THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name] ??
    currentValues?.[THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name] ??
    '',
  [THERAPY_FIELDS.DESCRIPTION.name]:
    data?.[THERAPY_FIELDS.DESCRIPTION.name] ??
    currentValues?.[THERAPY_FIELDS.DESCRIPTION.name] ??
    '',
  [THERAPY_FIELDS.NAME.name]:
    data?.[THERAPY_FIELDS.NAME.name] ?? currentValues?.[THERAPY_FIELDS.NAME.name] ?? '',

  [THERAPY_FIELDS.IS_ACTIVE.name]:
    data?.[THERAPY_FIELDS.IS_ACTIVE.name] ??
    currentValues?.[THERAPY_FIELDS.IS_ACTIVE.name],
})
