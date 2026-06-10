import type { FormValues } from "../../types/therapy.type";



export const mapApiToForm = (
  data: any,
  currentValues?: FormValues,
): FormValues => ({
 
//  step 3
  taxonomyCodeId : data?.taxonomyCodeId ?? currentValues?.taxonomyCodeId,
  taxonomyCodeOther : data?.taxonomyCodeOther ?? currentValues?.taxonomyCodeOther,
  description : data?.description ?? currentValues?.description,
  name : data?.name ?? currentValues?.name,
  isActive:data?.isActive ?? currentValues?.isActive
  
})