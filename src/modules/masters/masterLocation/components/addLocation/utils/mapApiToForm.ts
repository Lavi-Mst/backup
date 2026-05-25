import type { FormValues } from "../../../types/masterLocation.type";


export const mapApiToForm = (
  data: any,
  currentValues?: FormValues,
): FormValues => ({
  taxId: data?.taxId ?? currentValues?.taxId ?? '',
  phoneNumber: data?.phoneNumber ?? currentValues?.phoneNumber ?? '',
  extension: data?.extension ?? currentValues?.extension ?? '',
  timeZone: data?.timeZone ?? currentValues?.timeZone ?? '',
  startTime: data?.startTime ?? currentValues?.startTime ?? '',
  endTime: data?.endTime ?? currentValues?.endTime ?? '',
  location: data?.location ?? currentValues?.location ?? '',
  description: data?.description ?? currentValues?.description ?? '',
})