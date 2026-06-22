
import type { PaginationI } from '@/shared/types/api.type'

export interface MasterTherapyStateI {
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




export interface TaxonomyCodeT {
  value: string;
  label: string;
}
export interface FormValues {
  taxonomyCodeId: TaxonomyCodeT |  null
  taxonomyCodeOther: string|null
  isActive: boolean
  description: string
  name: string
}

export const initialValues: FormValues = {
  taxonomyCodeId: null,
  taxonomyCodeOther: null,
  isActive: true,
  description: '',
  name: '',
}


export type SelectOption = {
  label: string;
};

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
