export interface ApiResponseI<T> {
  data: T
  statusCode: number
  message: string
}

export interface ApiErrorI {
  message: string
  statusCode?: number
}

export interface PaginationI {
  page: number
  limit: number
  total: number
  totalPages: number
}
