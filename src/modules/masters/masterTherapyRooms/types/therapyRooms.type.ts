import type { PaginationI } from '@/shared/types/api.type'

export interface MasterTherapyRoomsStateI {
  therapyList: TherapyRoomsListResponse | null
  loading: boolean
  hasFetched: boolean
  error: string | null
}

export interface TherapyRoomsListResponse {
  pagination: PaginationI
  data: TherapyRoomListI[]
}

export interface TherapyRoomListI {
  id: string
  name: string
  roomCapacity:number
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

export interface TherapyRoomsI {
  id: string
  name: string
  roomCapacity:string
  description: string 
  isActive: boolean
  isArchived: boolean
  createdAt: string
  updatedAt: string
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
