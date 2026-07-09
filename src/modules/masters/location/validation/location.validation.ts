import * as Yup from 'yup'
import { LOCATION_FIELDS } from '../constants/fields.constant'
import { LENGTH_CONSTANT, OTHER } from '@/shared'

const convertToMinutes = (time: string) => {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}
export const stepSchemas = [
  Yup.object({
    [LOCATION_FIELDS.DESCRIPTION.name]: Yup.string()
      .trim()
      .max(LENGTH_CONSTANT.LIMIT.DESCRIPTION, ''),

    [LOCATION_FIELDS.EXT.name]: Yup.string()
      .matches(/^\d*$/, 'Extension is invalid')
      .max(LENGTH_CONSTANT.LIMIT.EXT, ''),

    [LOCATION_FIELDS.NAME.name]: Yup.string().required('Please enter location name'),

    [LOCATION_FIELDS.PHONE.name]: Yup.string()
      .required('Please enter phone number')
      .matches(/^[0-9]{10,15}$/, 'Phone number is invalid'),

    [LOCATION_FIELDS.START_TIME.name]: Yup.string(),

    [LOCATION_FIELDS.END_TIME.name]: Yup.string()

      .test('is-after-start', 'End time must be after start time', function (value) {
        const { startTime } = this.parent

        if (!startTime || !value) return true

        return convertToMinutes(value) > convertToMinutes(startTime)
      })
      .test('minimum-gap', 'Minimum 30 minutes required', function (value) {
        const { startTime } = this.parent

        if (!startTime || !value) return true

        const diff = convertToMinutes(value) - convertToMinutes(startTime)

        return diff >= 30
      }),

    [LOCATION_FIELDS.TAX_ID.name]: Yup.string()
      .matches(/^[0-9-]+$/, 'Tax ID is invalid')
      .max(LENGTH_CONSTANT.LIMIT.TAX_ID, 'Tax ID is invalid')
      .required('Please enter billing tax id'),
  }),

  Yup.object({
    [LOCATION_FIELDS.FACILITY_ID.name]: Yup.string().required('Facility is required'),

    [LOCATION_FIELDS.FACILITY_NPI_NUMBER.name]: Yup.string().required(
      'Facility NPI Number is required',
    ),

    [LOCATION_FIELDS.FACILITY_NAME.name]: Yup.string().required(
      'Facility Name is required',
    ),

    [LOCATION_FIELDS.FACILITY_ADDRESS.name]: Yup.string().required(
      'Facility Address is required',
    ),

    [LOCATION_FIELDS.FACILITY_ADDRESS_APT.name]: Yup.string(),

    [LOCATION_FIELDS.FACILITY_COUNTRY_ID.name]:
      Yup.string().required('Country is required'),

    [LOCATION_FIELDS.FACILITY_CITY.name]: Yup.string().required('City is required'),

    [LOCATION_FIELDS.FACILITY_STATE_ID.name]: Yup.string().required('State is required'),

    [LOCATION_FIELDS.FACILITY_ZIP_CODE.name]:
      Yup.string().required('Zip Code is required'),
  }),

  Yup.object().shape({
    [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: Yup.object({
      value: Yup.string().required(),
      label: Yup.string().required(),
    })
      .nullable()
      .required('Taxonomy Code ID is required'),

    [LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name]: Yup.string().when(
      ['taxonomyCodeId'],
      ([taxonomyCodeId], schema) => {
        const isOther = taxonomyCodeId?.label?.trim()?.toLowerCase()?.includes(OTHER)

        return isOther
          ? schema.required('Billing Provider Taxonomy Code is required')
          : schema.notRequired()
      },
    ),

    [LOCATION_FIELDS.BILLING_NPI_NUMBER.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_PROVIDER_NAME.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_ADDRESS.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_ADDRESS_APT.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_COUNTRY_ID.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_STATE_ID.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_CITY.name]: Yup.string().nullable(),
    [LOCATION_FIELDS.BILLING_ZIP_CODE.name]: Yup.string().nullable(),
  }),
]
export const stepFields = [
  [
    LOCATION_FIELDS.END_TIME.name,
    LOCATION_FIELDS.DESCRIPTION.name,
    LOCATION_FIELDS.EXT.name,
    LOCATION_FIELDS.PHONE.name,
    LOCATION_FIELDS.START_TIME.name,
    LOCATION_FIELDS.NAME.name,
    LOCATION_FIELDS.TAX_ID.name,
  ],
  [
    LOCATION_FIELDS.FACILITY_ID.name,
    LOCATION_FIELDS.FACILITY_NPI_NUMBER.name,
    LOCATION_FIELDS.FACILITY_NAME.name,
    LOCATION_FIELDS.FACILITY_ADDRESS.name,
    LOCATION_FIELDS.FACILITY_ADDRESS_APT.name,
    LOCATION_FIELDS.FACILITY_COUNTRY_ID.name,
    LOCATION_FIELDS.FACILITY_CITY.name,
    LOCATION_FIELDS.FACILITY_STATE_ID.name,
    LOCATION_FIELDS.FACILITY_ZIP_CODE.name,
  ],
  [
    LOCATION_FIELDS.TAXONOMY_CODE_ID.name,
    LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name,
    LOCATION_FIELDS.BILLING_NPI_NUMBER.name,
    LOCATION_FIELDS.BILLING_PROVIDER_NAME.name,
    LOCATION_FIELDS.BILLING_ADDRESS.name,
    LOCATION_FIELDS.BILLING_ADDRESS_APT.name,
    LOCATION_FIELDS.BILLING_COUNTRY_ID.name,
    LOCATION_FIELDS.BILLING_STATE_ID.name,
    LOCATION_FIELDS.BILLING_CITY.name,
    LOCATION_FIELDS.BILLING_ZIP_CODE.name,
  ],
]
