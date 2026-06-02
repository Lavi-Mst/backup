import type { FormValues } from "../../../types/masterLocation.type";


export const mapApiToForm = (
  data: any,
  currentValues?: FormValues,
): FormValues => ({
  // step-1
  taxId: data?.taxId ?? currentValues?.taxId ?? '',
  phoneNo: data?.phoneNo ?? currentValues?.phoneNo ?? '',
  ext: data?.ext ?? currentValues?.ext ?? '',
  startTime: data?.startTime ?? currentValues?.startTime ?? '',
  endTime: data?.endTime ?? currentValues?.endTime ?? '',
  description: data?.description ?? currentValues?.description ?? '',


  // step-2
  facilityId: data?.facilityId ?? currentValues?.facilityId ?? '' ,
  facilityNpiNumber: data?.facilityNpiNumber ?? currentValues?.facilityNpiNumber ?? '',
  facilityName: data?.facilityName ?? currentValues?.facilityName   ?? '',
  facilityAddress: data?.facilityAddress ?? currentValues?.facilityAddress  ?? '',
  facilityAddressApt: data?.facilityAddressApt ?? currentValues?.facilityAddressApt  ?? '',
  facilityCountryId: data?.facilityCountryId ?? currentValues?.facilityCountryId  ?? '',
  facilityStateId: data?.facilityStateId ?? currentValues?.facilityStateId    ?? '',
  facilityCity: data?.facilityCity ?? currentValues?.facilityCity  ?? '',
  facilityZipCode: data?.facilityZipCode ?? currentValues?.facilityZipCode  ?? '',
})