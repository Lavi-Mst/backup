import { LOCATION_FIELDS } from '../constants/fields.constant'
import type { TaxonomyCodeI } from '../../therapy/types/therapy.type'
import type { PaginationI } from '@/shared'
export interface MasterLocationStateI {
  locationList: LocationListResponse | null
  loading: boolean
  hasFetched: boolean
  error: string | null
}
export interface LocationListResponse {
  pagination: PaginationI
  data: LocationListI[]
}

interface LocationBasicInfo {
  [LOCATION_FIELDS.TAX_ID.name]: string
  [LOCATION_FIELDS.PHONE.name]: string
  [LOCATION_FIELDS.EXT.name]: string
  [LOCATION_FIELDS.START_TIME.name]: string
  [LOCATION_FIELDS.END_TIME.name]: string
  [LOCATION_FIELDS.DESCRIPTION.name]: string
  [LOCATION_FIELDS.NAME.name]: string
}

interface FacilityInfo {
  [LOCATION_FIELDS.FACILITY_ID.name]: string
  [LOCATION_FIELDS.FACILITY_NPI_NUMBER.name]: string
  [LOCATION_FIELDS.FACILITY_NAME.name]: string
  [LOCATION_FIELDS.FACILITY_ADDRESS.name]: string
  [LOCATION_FIELDS.FACILITY_ADDRESS_APT.name]: string
  [LOCATION_FIELDS.FACILITY_COUNTRY_ID.name]: string
  [LOCATION_FIELDS.FACILITY_CITY.name]: string
  [LOCATION_FIELDS.FACILITY_STATE_ID.name]: string
  [LOCATION_FIELDS.FACILITY_ZIP_CODE.name]: string
}

interface BillingInfo {
  [LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name]: string | null
  [LOCATION_FIELDS.BILLING_NPI_NUMBER.name]: string
  [LOCATION_FIELDS.BILLING_PROVIDER_NAME.name]: string
  [LOCATION_FIELDS.BILLING_ADDRESS.name]: string
  [LOCATION_FIELDS.BILLING_ADDRESS_APT.name]: string
  [LOCATION_FIELDS.BILLING_COUNTRY_ID.name]: string
  [LOCATION_FIELDS.BILLING_STATE_ID.name]: string
  [LOCATION_FIELDS.BILLING_CITY.name]: string
  [LOCATION_FIELDS.BILLING_ZIP_CODE.name]: string
}

export interface LocationListI {
  [LOCATION_FIELDS.ID.name]: string
  [LOCATION_FIELDS.NAME.name]: string
  [LOCATION_FIELDS.DESCRIPTION.name]: string
  [LOCATION_FIELDS.FACILITY_ID.name]: string
  [LOCATION_FIELDS.FACILITY_NAME.name]: string
  [LOCATION_FIELDS.FACILITY_ADDRESS.name]: string
  [LOCATION_FIELDS.IS_ARCHIVED.name]: boolean
}

interface FormTaxonomyInfo {
  [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: TaxonomyCodeT | null
}

interface ApiTaxonomyInfo {
  [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: string | null
  [LOCATION_FIELDS.TAXONOMY_CODE.name]: TaxonomyCodeI
}

export interface FormValues
  extends LocationBasicInfo, FacilityInfo, BillingInfo, FormTaxonomyInfo {}

export interface LocationI
  extends LocationBasicInfo, FacilityInfo, BillingInfo, ApiTaxonomyInfo {}

export interface TaxonomyCodeT {
  value: string
  label: string
}

export interface LocationResponseI extends LocationI {
  [LOCATION_FIELDS.ID.name]: string
  [LOCATION_FIELDS.COMPLETION_STEP.name]: number
  [LOCATION_FIELDS.TOTAL_STEPS.name]: number
  [LOCATION_FIELDS.IS_ARCHIVED.name]: boolean
}

export interface PlaceDetailsResponse {
  formattedAddress: string
  addressComponents: NestedAddress[]
  location: {
    latitude: number
    longitude: number
  }
  displayName: {
    text: string
    languageCode: string
  }
}

export interface NestedAddress {
  languageCode: string
  longText: string
  types: string[]
}

export interface UseAddressSearchProps {
  searchValue: string
  delay: number
}

export interface PlaceMatch {
  endOffset: number
}

export interface PlaceText {
  text: string
  matches: PlaceMatch[]
}

export interface PlacePrediction {
  placeId: string
  text: PlaceText
}

export interface Suggestion {
  placePrediction: PlacePrediction
}

export interface PlacesAutocompleteResponse {
  suggestions: Suggestion[]
}

export type GetLocationListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}

export const initialValues: FormValues = {
  // step 1
  [LOCATION_FIELDS.TAX_ID.name]: '',
  [LOCATION_FIELDS.PHONE.name]: '',
  [LOCATION_FIELDS.EXT.name]: '',
  [LOCATION_FIELDS.START_TIME.name]: '',
  [LOCATION_FIELDS.END_TIME.name]: '',
  [LOCATION_FIELDS.DESCRIPTION.name]: '',
  [LOCATION_FIELDS.NAME.name]: '',

  [LOCATION_FIELDS.FACILITY_ID.name]: '',
  [LOCATION_FIELDS.FACILITY_NPI_NUMBER.name]: '',
  [LOCATION_FIELDS.FACILITY_NAME.name]: '',
  [LOCATION_FIELDS.FACILITY_ADDRESS.name]: '',
  [LOCATION_FIELDS.FACILITY_ADDRESS_APT.name]: '',
  [LOCATION_FIELDS.FACILITY_COUNTRY_ID.name]: '',
  [LOCATION_FIELDS.FACILITY_CITY.name]: '',
  [LOCATION_FIELDS.FACILITY_STATE_ID.name]: '',
  [LOCATION_FIELDS.FACILITY_ZIP_CODE.name]: '',

  [LOCATION_FIELDS.TAXONOMY_CODE_ID.name]: null,
  [LOCATION_FIELDS.BILLING_PROVIDER_TAXONOMY_CODE.name]: null,
  [LOCATION_FIELDS.BILLING_NPI_NUMBER.name]: '',
  [LOCATION_FIELDS.BILLING_PROVIDER_NAME.name]: '',
  [LOCATION_FIELDS.BILLING_ADDRESS.name]: '',
  [LOCATION_FIELDS.BILLING_ADDRESS_APT.name]: '',
  [LOCATION_FIELDS.BILLING_COUNTRY_ID.name]: '',
  [LOCATION_FIELDS.BILLING_STATE_ID.name]: '',
  [LOCATION_FIELDS.BILLING_CITY.name]: '',
  [LOCATION_FIELDS.BILLING_ZIP_CODE.name]: '',
}

type SelectedPlace = {
  item: Suggestion
  type: 'facility' | 'taxonomy'
}
export interface BillingProviderInformationProps {
  onNext: () => void
  onPrev: () => void
  fetchAddressList: Suggestion[]
  showList: boolean
  onSelectPlace: (data: SelectedPlace) => Promise<void>
  setLocationSearchTerm: (arg: string) => void
}

export interface FacilityServiceLocationInformationProps {
  onNext: () => void
  onPrev: () => void
  fetchAddressList: Suggestion[]
  showList: boolean
  onSelectPlace: (data: SelectedPlace) => Promise<void>
  setLocationSearchTerm: (arg: string) => void
}

export interface GeneralOfficeInformationProps {
  onNext?: () => void
}
