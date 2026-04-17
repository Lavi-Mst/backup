import clsx from 'clsx'
import type { TableProps, SortOrder } from './table.types'

const Table = <T,>({
  columns,
  data,
  loading = false,
  emptyText = 'No data found',

  sortBy,
  sortOrder = 'asc',
  onSort,
}: TableProps<T>) => {
  const handleSort = (col: (typeof columns)[number]) => {
    if (!col.sortable || !onSort) return

    const key = col.sortKey || col.accessor

    let newOrder: SortOrder = 'asc'

    if (sortBy === key) {
      newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
    }

    onSort(String(key), newOrder)
  }

  const renderSortIcon = (col: (typeof columns)[number]) => {
    const key = col.sortKey || col.accessor

    if (!col.sortable) return null

    if (sortBy !== key) return '↕'

    return sortOrder === 'asc' ? '↑' : '↓'
  }

  return (
    <div className="w-full border rounded-xl overflow-hidden bg-white">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Header */}
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  onClick={() => handleSort(col)}
                  className={clsx(
                    'text-left px-4 py-3 font-semibold select-none',
                    col.sortable && 'cursor-pointer',
                    col.className,
                  )}
                >
                  <div className="flex items-center gap-1">
                    {col.header}
                    <span className="text-xs">{renderSortIcon(col)}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-6">
                  Loading...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-6">
                  {emptyText}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t hover:bg-gray-50 transition">
                  {columns.map((col, colIndex) => {
                    const value = row[col.accessor]

                    return (
                      <td
                        key={colIndex}
                        className="px-4 py-3 text-gray-700 truncate max-w-[200px]"
                      >
                        {col.render ? col.render(row) : String(value)}
                      </td>
                    )
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Table
