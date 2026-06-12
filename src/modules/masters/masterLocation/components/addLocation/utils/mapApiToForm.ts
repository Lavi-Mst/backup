import type { FormValues, LocationResponseI } from "../../../types/masterLocation.type";


export const mapApiToForm = (
  data: LocationResponseI,
  currentValues?: FormValues,
): FormValues => ({
  // step-1
  taxId: data?.taxId ?? currentValues?.taxId ?? '',
  phoneNo: data?.phoneNo ?? currentValues?.phoneNo ?? '',
  name:data?.name ?? currentValues?.name ?? '',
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

//  step 3
  taxonomyCodeId : data?.taxonomyCodeId ?? currentValues?.taxonomyCodeId,
  billingProviderTaxonomyCode : data?.billingProviderTaxonomyCode ?? currentValues?.billingProviderTaxonomyCode,
  billingNpiNumber : data?.billingNpiNumber ?? currentValues?.billingNpiNumber,
  billingProviderName : data?.billingProviderName ?? currentValues?.billingProviderName,
  billingAddress : data?.billingAddress ?? currentValues?.billingAddress ,
  billingAddressApt :  data?.billingAddressApt ?? currentValues?.billingAddressApt ,
  billingCountryId :  data?.billingCountryId ?? currentValues?.billingCountryId,
  billingStateId : data?.billingStateId ?? currentValues?.billingStateId,
  billingCity : data?.billingCity ?? currentValues?.billingCity,
  billingZipCode : data?.billingZipCode ?? currentValues?.billingZipCode
})