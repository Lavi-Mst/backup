import type { PaginationI } from '@/shared/types/api.type'

export interface MasterTherapyRoomsStateI {
  therapyList: TherapyListResponse | null
  loading: boolean
  hasFetched: boolean
  error: string | null
}

export interface TherapyListResponse {
  pagination: PaginationI
  data: TherapyListI[]
}

export interface TherapyListI {
  id: string
  name: string
  description: string
  isArchived: boolean
}

export interface FormValues {
  taxonomyCodeId: string
  taxonomyCodeOther: string | null
  isActive: boolean
  description: string
  name: string
  taxonomyCodeLabel?: string
}

export const initialValues: FormValues = {
  taxonomyCodeId: '',
  taxonomyCodeOther: null,
  isActive: true,
  description: '',
  name: '',
  taxonomyCodeLabel: '',
}

export type SelectOption = {
  label: string
}

export interface TherapyI {
  id: string
  name: string
  taxonomyCodeId: string
  taxonomyCodeOther: string | null
  description: string | null
  isActive: boolean
  isArchived: boolean
  createdAt: string
  updatedAt: string
  taxonomyCode: TaxonomyCodeI
}

export type GetTherapyListPayload = {
  page: number
  limit: number
  search?: string
  isActive?: boolean
}
export interface TaxonomyCodeI {
  id: string
  code: string
  title: string
  isArchived: boolean
  createdAt: string
  updatedAt: string
}
