export interface ApiResponseI<T> {
  data: T
  statusCode: number
  message: string
}

export interface ApiErrorI {
  message: string
  statusCode?: number
}
