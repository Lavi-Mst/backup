import type { PaginationI } from '@/shared'
import { THERAPY_FIELDS } from '../constants/fields.constant'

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

export interface TaxonomyCodeT {
  value: string
  label: string
}

export interface TherapyListI {
  [THERAPY_FIELDS.ID.name]: string
  [THERAPY_FIELDS.NAME.name]: string
  [THERAPY_FIELDS.DESCRIPTION.name]: string
  [THERAPY_FIELDS.IS_ARCHIVED.name]: boolean
}

export interface FormValues {
  [THERAPY_FIELDS.TAXONOMY_CODE_ID.name]: TaxonomyCodeT | null
  [THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name]: string | null
  [THERAPY_FIELDS.IS_ACTIVE.name]: boolean
  [THERAPY_FIELDS.DESCRIPTION.name]: string
  [THERAPY_FIELDS.NAME.name]: string
}

export const initialValues: FormValues = {
  [THERAPY_FIELDS.TAXONOMY_CODE_ID.name]: null,
  [THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name]: null,
  [THERAPY_FIELDS.IS_ACTIVE.name]: true,
  [THERAPY_FIELDS.DESCRIPTION.name]: '',
  [THERAPY_FIELDS.NAME.name]: '',
}

export interface TherapyI {
  [THERAPY_FIELDS.ID.name]: string
  [THERAPY_FIELDS.NAME.name]: string
  [THERAPY_FIELDS.TAXONOMY_CODE_ID.name]: string
  [THERAPY_FIELDS.TAXONOMY_CODE_OTHER.name]: string | null
  [THERAPY_FIELDS.DESCRIPTION.name]: string | null
  [THERAPY_FIELDS.IS_ACTIVE.name]: boolean
  [THERAPY_FIELDS.IS_ARCHIVED.name]: boolean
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
}

export interface TherapyInformationProps {
  onNext?: () => void
}
