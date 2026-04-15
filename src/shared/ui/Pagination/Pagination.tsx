import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { PaginationProps } from './pagination.types'

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-between mt-4 text-sm">
      {/* Left */}
      <div className="flex items-center gap-2">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="p-2 border rounded disabled:opacity-50"
        >
          <ChevronLeft size={16} />
        </button>

        {pages.slice(0, 5).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 rounded ${
              currentPage === page ? 'bg-green-100 text-green-600' : 'hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        ))}

        {totalPages > 5 && <span>...</span>}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="p-2 border rounded disabled:opacity-50"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <select className="border rounded px-2 py-1">
          <option>10 / page</option>
          <option>20 / page</option>
          <option>50 / page</option>
        </select>

        <div className="flex items-center gap-2">
          <span>Go to page</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            className="w-16 border rounded px-2 py-1"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const val = Number((e.target as HTMLInputElement).value)
                if (val >= 1 && val <= totalPages) {
                  onPageChange(val)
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
