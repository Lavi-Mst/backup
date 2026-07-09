import { useState } from 'react'

type SortOrder = 'asc' | 'desc'

const useTableQuery = () => {
  const [query, setQuery] = useState({
    search: '',
    page: 1,
    limit: 10,
    sortBy: null as string | null,
    sortOrder: 'asc' as SortOrder,
    filters: [] as string[],
  })

  const setSearch = (search: string) => {
    setQuery((prev) => ({
      ...prev,
      search,
      page: 1,
    }))
  }

  const setPage = (page: number) => {
    setQuery((prev) => ({ ...prev, page }))
  }

  const setSort = (sortBy: string, sortOrder: SortOrder) => {
    setQuery((prev) => ({ ...prev, sortBy, sortOrder }))
  }

  const setFilters = (filters: string[]) => {
    setQuery((prev) => ({
      ...prev,
      filters,
      page: 1,
    }))
  }

  const setLimit = (limit: number) => {
    setQuery((prev) => ({
      ...prev,
      limit,
      page: 1,
    }))
  }

  return {
    query,
    setSearch,
    setPage,
    setSort,
    setFilters,
    setLimit,
  }
}

export default useTableQuery
