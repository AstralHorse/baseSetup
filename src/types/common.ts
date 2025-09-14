export type Status = 'idle' | 'loading' | 'success' | 'error'

export interface BaseResponse {
  success: boolean
  message?: string
}

export interface PaginationParams {
  page: number
  limit: number
}

export interface SortParams {
  field: string
  order: 'asc' | 'desc'
}

export interface FilterParams {
  [key: string]: string | number | boolean | null | undefined
}

export interface QueryParams extends PaginationParams, Partial<SortParams> {
  filters?: FilterParams
}

export type WithRequired<T, K extends keyof T> = T & { [P in K]-?: T[P] }

export type Nullable<T> = T | null

export type Optional<T> = T | undefined
