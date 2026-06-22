import { THERAPY_FIELDS } from "../../constants/fields.constant";
import type { FormValues, TherapyI } from "../../types/therapy.type";



export const mapApiToForm = (
  data: TherapyI,
  currentValues?: FormValues,
): FormValues => ({
 
//  step 3
  [THERAPY_FIELDS.TaxonomyCode.name]: data.taxonomyCode
  ? {
      value: data.taxonomyCode.id,
      label: [
        data.taxonomyCode.code,
        data.taxonomyCode.title?.replace(/\./g, ""),
      ]
        .filter(Boolean)
        .join("-"),
    }
  : currentValues?.taxonomyCodeId ?? null,
  [THERAPY_FIELDS.TaxonomyCodeOther.name] : data?.taxonomyCodeOther ?? currentValues?.taxonomyCodeOther ?? "",
  [THERAPY_FIELDS.DESCRIPTION.name] : data?.description ?? currentValues?.description ?? "",
  [THERAPY_FIELDS.NAME.name] : data?.name ?? currentValues?.name ?? "",
  [THERAPY_FIELDS.IS_ACTIVE.name]:data?.isActive ?? currentValues?.isActive 
  
})