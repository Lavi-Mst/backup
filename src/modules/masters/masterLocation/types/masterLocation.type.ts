import type { PaginationI } from '@/shared/types/api.type'
import type { TaxonomyCodeI } from '../../masterTherapy/types/therapy.type'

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

export interface LocationListI {
  id: string
  name: string
  description: string
  facilityId: string
  facilityName: string
  facilityAddress: string
  isArchived: boolean
}

export interface FormValues {
  // step 1
  taxId: string
  phoneNo: string
  ext: string
  startTime: string
  endTime: string
  description: string
  name: string

  // step 2
  facilityId: string
  facilityNpiNumber: string
  facilityName: string
  facilityAddress: string
  facilityAddressApt: string
  facilityCountryId: string
  facilityCity: string
  facilityStateId: string
  facilityZipCode: string

  // step 3
  taxonomyCodeId: TaxonomyCodeT | null
  billingProviderTaxonomyCode: string | null
  billingNpiNumber: string
  billingProviderName: string
  billingAddress: string
  billingAddressApt: string
  billingCountryId: string
  billingStateId: string
  billingCity: string
  billingZipCode: string
}

export interface LocationI {
  // step 1
  taxId: string
  phoneNo: string
  ext: string
  startTime: string
  endTime: string
  description: string
  name: string

  // step 2
  facilityId: string
  facilityNpiNumber: string
  facilityName: string
  facilityAddress: string
  facilityAddressApt: string
  facilityCountryId: string
  facilityCity: string
  facilityStateId: string
  facilityZipCode: string

  // step 3
  taxonomyCodeId: string | null
  taxonomyCode: TaxonomyCodeT
  billingProviderTaxonomyCode: string | null
  billingNpiNumber: string
  billingProviderName: string
  billingAddress: string
  billingAddressApt: string
  billingCountryId: string
  billingStateId: string
  billingCity: string
  billingZipCode: string
}
export interface TaxonomyCodeT {
  value: string
  label: string
}
export const initialValues: FormValues = {
  // step 1
  taxId: '',
  phoneNo: '',
  ext: '',
  startTime: '',
  endTime: '',
  description: '',
  name: '',

  facilityId: '',
  facilityNpiNumber: '',
  facilityName: '',
  facilityAddress: '',
  facilityAddressApt: '',
  facilityCountryId: '',
  facilityCity: '',
  facilityStateId: '',
  facilityZipCode: '',

  taxonomyCodeId: null,
  billingProviderTaxonomyCode: null,
  billingNpiNumber: '',
  billingProviderName: '',
  billingAddress: '',
  billingAddressApt: '',
  billingCountryId: '',
  billingStateId: '',
  billingCity: '',
  billingZipCode: '',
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

export interface LocationResponseI {
  id: string
  name: string
  taxId: string
  phoneNo: string
  ext: string
  startTime: string
  endTime: string
  description: string

  facilityId: string
  facilityName: string
  facilityNpiNumber: string
  facilityAddress: string
  facilityAddressApt: string
  facilityCountryId: string
  facilityStateId: string
  facilityCity: string
  facilityZipCode: string

  taxonomyCodeId: string
  taxonomyCode: TaxonomyCodeI
  billingProviderTaxonomyCode: string
  billingNpiNumber: string
  billingProviderName: string
  billingAddress: string
  billingAddressApt: string
  billingCountryId: string
  billingStateId: string
  billingCity: string
  billingZipCode: string

  completionStep: number
  totalSteps: number

  isArchived: boolean

  createdAt: string
  updatedAt: string
}
