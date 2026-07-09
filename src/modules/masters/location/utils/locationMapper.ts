import { LOCATION_FIELDS } from '../constants/fields.constant'
import type { FormValues, LocationResponseI } from '../types/location.type'

export const mapApiToForm = (
  data: LocationResponseI,
  currentValues?: FormValues,
): FormValues => ({
  [LOCATION_FIELDS.TAX_ID.name]:
    data?.[LOCATION_FIELDS.TAX_ID.name] ??
    currentValues?.[LOCATION_FIELDS.TAX_ID.name] ??
    '',
  [LOCATION_FIELDS.PHONE.name]:
    data?.[LOCATION_FIELDS.PHONE.name] ??
    currentValues?.[LOCATION_FIELDS.PHONE.name] ??
    '',
  [LOCATION_FIELDS.NAME.name]:
    data?.[LOCATION_FIELDS.NAME.name] ?? currentValues?.[LOCATION_FIELDS.NAME.name] ?? '',
  [LOCATION_FIELDS.EXT.name]:
    data?.[LOCATION_FIELDS.EXT.name] ?? currentValues?.[LOCATION_FIELDS.EXT.name] ?? '',
  [LOCATION_FIELDS.START_TIME.name]:
    data?.[LOCATION_FIELDS.START_TIME.name] ??
    currentValues?.[LOCATION_FIELDS.START_TIME.name] ??
    '',
  [LOCATION_FIELDS.END_TIME.name]:
    data?.[LOCATION_FIELDS.END_TIME.name] ??
    currentValues?.[LOCATION_FIELDS.END_TIME.name] ??
    '',
  [LOCATION_FIELDS.DESCRIPTION.name]:
    data?.[LOCATION_FIELDS.DESCRIPTION.name] ??
    currentValues?.[LOCATION_FIELDS.DESCRIPTION.name] ??
    '',

  [LOCATION_FIELDS.FACILITY_ID.name]:
    data?.[LOCATION_FIELDS.FACILITY_ID.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_ID.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_NPI_NUMBER.name]:
    data?.[LOCATION_FIELDS.FACILITY_NPI_NUMBER.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_NPI_NUMBER.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_NAME.name]:
    data?.[LOCATION_FIELDS.FACILITY_NAME.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_NAME.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_ADDRESS.name]:
    data?.[LOCATION_FIELDS.FACILITY_ADDRESS.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_ADDRESS.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_ADDRESS_APT.name]:
    data?.[LOCATION_FIELDS.FACILITY_ADDRESS_APT.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_ADDRESS_APT.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_COUNTRY_ID.name]:
    data?.[LOCATION_FIELDS.FACILITY_COUNTRY_ID.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_COUNTRY_ID.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_STATE_ID.name]:
    data?.[LOCATION_FIELDS.FACILITY_STATE_ID.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_STATE_ID.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_CITY.name]:
    data?.[LOCATION_FIELDS.FACILITY_CITY.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_CITY.name] ??
    '',
  [LOCATION_FIELDS.FACILITY_ZIP_CODE.name]:
    data?.[LOCATION_FIELDS.FACILITY_ZIP_CODE.name] ??
    currentValues?.[LOCATION_FIELDS.FACILITY_ZIP_CODE.name] ??
    '',
  [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: data?.[LOCATION_FIELDS.TAXONOMY_CODE_ID.name]
    ? {
        value: data.taxonomyCode.id,
        label: [data.taxonomyCode.code, data.taxonomyCode.title?.replace(/\./g, '')]
          .filter(Boolean)
          .join('-'),
      }
    : (currentValues?.taxonomyCodeId ?? null),
  [LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name]:
    data?.[LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name] ??
    null,
  [LOCATION_FIELDS.BILLING_NPI_NUMBER.name]:
    data?.[LOCATION_FIELDS.BILLING_NPI_NUMBER.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_NPI_NUMBER.name] ??
    '',
  [LOCATION_FIELDS.BILLING_PROVIDER_NAME.name]:
    data?.[LOCATION_FIELDS.BILLING_PROVIDER_NAME.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_PROVIDER_NAME.name] ??
    '',
  [LOCATION_FIELDS.BILLING_ADDRESS.name]:
    data?.[LOCATION_FIELDS.BILLING_ADDRESS.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_ADDRESS.name] ??
    '',
  [LOCATION_FIELDS.BILLING_ADDRESS_APT.name]:
    data?.[LOCATION_FIELDS.BILLING_ADDRESS_APT.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_ADDRESS_APT.name] ??
    '',
  [LOCATION_FIELDS.BILLING_COUNTRY_ID.name]:
    data?.[LOCATION_FIELDS.BILLING_COUNTRY_ID.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_COUNTRY_ID.name] ??
    '',
  [LOCATION_FIELDS.BILLING_STATE_ID.name]:
    data?.[LOCATION_FIELDS.BILLING_STATE_ID.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_STATE_ID.name] ??
    '',
  [LOCATION_FIELDS.BILLING_CITY.name]:
    data?.[LOCATION_FIELDS.BILLING_CITY.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_CITY.name] ??
    '',
  [LOCATION_FIELDS.BILLING_ZIP_CODE.name]:
    data?.[LOCATION_FIELDS.BILLING_ZIP_CODE.name] ??
    currentValues?.[LOCATION_FIELDS.BILLING_ZIP_CODE.name] ??
    '',
})
