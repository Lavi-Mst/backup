import type { PaginationI } from '@/shared/types/api.type'

export interface MasterLocationStateI {
  locationList: LocationListResponse | null
  loading: boolean
  hasFetched: boolean
  error: string | null
  dropdownList: dropDownListData | null
}

export interface dropDownListData {
  taxonomyCode: TaxonomyCode[],
  facility: Facility[],
  country: Country[]
  state: State[]
}

interface TaxonomyCode {
  id: string,
  code: string,
  title: string
}
interface Facility {
  id: string,
  code: string,
  title: string
}
interface Country {
  id: string,
  code: string,
  title: string
}
interface State {
  id: string,
  code: string,
  title: string,
  countryId: string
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
  taxonomyCodeId: string
  billingProviderTaxonomyCode?: string | null
  billingNpiNumber: string
  billingProviderName: string
  billingAddress: string
  billingAddressApt: string
  billingCountryId: string
  billingStateId: string
  billingCity: string
  billingZipCode: string
  billingCodeLabel?: string
}

export const initialValues: FormValues = {
  // step 1
  taxId: "",
  phoneNo: "",
  ext: "",
  startTime: "",
  endTime: "",
  description: "",
  name: "",

  facilityId: "",
  facilityNpiNumber: "",
  facilityName: "",
  facilityAddress: "",
  facilityAddressApt: "",
  facilityCountryId: "",
  facilityCity: "",
  facilityStateId: "",
  facilityZipCode: "",

  taxonomyCodeId: "",
  billingProviderTaxonomyCode: "",
  billingNpiNumber: "",
  billingProviderName: "",
  billingAddress: "",
  billingAddressApt: "",
  billingCountryId: "",
  billingStateId: "",
  billingCity: "",
  billingZipCode: "",
  billingCodeLabel: ""

}


export interface PlaceDetailsResponse {
  formattedAddress: string;
  addressComponents: NestedAddress[]
  location: {
    latitude: number;
    longitude: number;
  };
  displayName: {
    text: string;
    languageCode: string;
  };
}

export interface NestedAddress {
  languageCode: string
  longText: string
  types: string[]
}

export interface UseAddressSearchProps {
  searchValue: string;

  delay: number;

}

export interface PlaceMatch {
  endOffset: number;
}

export interface PlaceText {
  text: string;
  matches: PlaceMatch[];
}

export interface PlacePrediction {
  placeId: string;
  text: PlaceText;
}

export interface Suggestion {
  placePrediction: PlacePrediction;
}

export interface PlacesAutocompleteResponse {
  suggestions: Suggestion[];
}


export type GetLocationListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}


export interface LocationResponseI {
  id: string;
  name: string;
  taxId: string;
  phoneNo: string;
  ext: string;
  startTime: string;
  endTime: string;
  description: string;

  facilityId: string;
  facilityName: string;
  facilityNpiNumber: string;
  facilityAddress: string;
  facilityAddressApt: string;
  facilityCountryId: string;
  facilityStateId: string;
  facilityCity: string;
  facilityZipCode: string;

  taxonomyCodeId: string;
  billingProviderTaxonomyCode: string;
  billingNpiNumber: string;
  billingProviderName: string;
  billingAddress: string;
  billingAddressApt: string;
  billingCountryId: string;
  billingStateId: string;
  billingCity: string;
  billingZipCode: string;

  completionStep: number;
  totalSteps: number;

  isArchived: boolean;

  createdAt: string;
  updatedAt: string;
}

export type SelectOption = {
  label: string;
};