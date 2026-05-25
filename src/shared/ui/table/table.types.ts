export type SortOrder = 'asc' | 'desc'

export interface Column<T, K extends keyof T = keyof T> {
  header: string
  accessor: K

  render?: (row: T) => React.ReactNode
  cardRender?: (row: T) => React.ReactNode

  sortable?: boolean
  sortKey?: string

  className?: string
  headerClassName?: string
}

export interface TableProps<T> {
  columns: Column<T>[]
  data: T[]

  loading?: boolean
  emptyText?: string

  sortBy?: keyof T | string | null
  sortOrder?: SortOrder
  onSort?: (sortBy: string, order: SortOrder) => void
}
