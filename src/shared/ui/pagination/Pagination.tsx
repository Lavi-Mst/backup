import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { PaginationProps } from './pagination.types'
import PageSizeDropdown from './PageSizeDropDown'

const Pagination = ({
  currentPage,
  totalPages,
  limit,
  onPageChange,
  onLimitChange,
}: PaginationProps) => {
  const getVisiblePages = () => {
    const result: (number | string)[] = []

    // If small pages, show all
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    // Near start
    if (currentPage <= 3) {
      result.push(1, 2, 3)
      result.push('...')
      result.push(totalPages)
      return result
    }

    // Near end
    if (currentPage >= totalPages - 2) {
      result.push(1)
      result.push('...')
      result.push(totalPages - 2, totalPages - 1, totalPages)
      return result
    }

    // Middle (compact: only 2 pages around current)
    result.push(1)
    result.push('...')
    result.push(currentPage - 1, currentPage)
    result.push('...')
    result.push(totalPages)

    return result
  }

  return (
    <div className="flex gap-3 px-[10px] py-2 items-center w-full bg-white  justify-center xs:justify-between  border rounded-3xl mt-auto">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="border rounded-3xl disabled:opacity-50 h-[24px] w-[24px] flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="text-xs font-medium border rounded-3xl px-2 py-1  xs:hidden h-[24px]">
            <span className="text-green-600">{currentPage} </span> / {totalPages}
          </span>
          <div className="hidden xs:flex items-center gap-1.5">
            {getVisiblePages().map((page, index) => {
              if (page === '...') {
                return (
                  <span key={`dots-${index}`} className="px-2">
                    ...
                  </span>
                )
              }

              const isCurrent = currentPage === page

              return (
                <button
                  key={`${page}-${index}`}
                  onClick={() => onPageChange(page as number)}
                  className={`
                 h-[24px] min-w-[24px] px-1
                 flex items-center justify-center
                 rounded-3xl text-xs
                 ${isCurrent ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100'}
               `}
                >
                  {page}
                </button>
              )
            })}
          </div>

          <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="border rounded-3xl disabled:opacity-50 h-[24px] w-[24px] flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1 flex-wrap sm:flex-nowrap">
        <PageSizeDropdown limit={limit} onChange={onLimitChange} />

        <div className="flex items-center gap-1">
          <span className="text-xs hidden sm:inline">Go to page</span>

          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={String(totalPages).length}
            placeholder="Page"
            className="w-[54px] h-[24px] border rounded-3xl px-2 py-1 text-xs"
            onChange={(e) => {
              e.target.value = e.target.value.replace(/[^0-9]/g, '')
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = Number((e.target as HTMLInputElement).value)
                if (val >= 1 && val <= totalPages) {
                  onPageChange(val)
                  ;(e.target as HTMLInputElement).value = ''
                }
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Pagination
