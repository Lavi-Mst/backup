import type { FormValues, TherapyI } from "../../types/therapy.type";



export const mapApiToForm = (
  data: TherapyI,
  currentValues?: FormValues,
): FormValues => ({
 
//  step 3
  taxonomyCodeId: data.taxonomyCode
    ? {
        id: data.taxonomyCode.id,
        label: [
          data.taxonomyCode.code,
          data.taxonomyCode.title?.replace(/\./g, ""),
        ]
          .filter(Boolean)
          .join("-"),
      }
    : currentValues?.taxonomyCodeId ?? null,
  taxonomyCodeOther : data?.taxonomyCodeOther ?? currentValues?.taxonomyCodeOther ?? "",
  description : data?.description ?? currentValues?.description ?? "",
  name : data?.name ?? currentValues?.name ?? "",
  isActive:data?.isActive ?? currentValues?.isActive 
  
})