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

export interface FormValues {
  taxonomyCodeId: string
  taxonomyCodeOther: string|null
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
