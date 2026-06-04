import type { PaginationI } from '@/shared/types/api.type'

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
}

export const initialValues: FormValues = {
  // step 1
  taxId: '',
  phoneNo: '',
  ext: '',
  startTime: '',
  endTime: '',
  description: '',

  facilityId: '',
  facilityNpiNumber: '',
  facilityName: '',
  facilityAddress: '',
  facilityAddressApt: '',
  facilityCountryId: '',
  facilityCity: '',
  facilityStateId: '',
  facilityZipCode: '',
}

export type GetLocationListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}
