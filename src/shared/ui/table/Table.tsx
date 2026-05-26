import clsx from 'clsx'
import type { TableProps, SortOrder } from './table.types'
import Loader from '../loader/Loader'
import { ArrowIcon } from '@/assets'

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

    const isActive = sortBy === key

    if (!isActive) {
      return (
        <div className="flex flex-col leading-none gap-0.5">
          <ArrowIcon rotation={180} fill="black" />
          <ArrowIcon fill="black" />
        </div>
      )
    }

    return (
      <div className="flex flex-col leading-none gap-0.5">
        <ArrowIcon
          rotation={180}
          fill={sortOrder === 'asc' ? '#00A63E' : 'black'}
          className="transition-all duration-200"
        />

        <ArrowIcon
          fill={sortOrder === 'desc' ? '#00A63E' : 'black'}
          className="transition-all duration-200"
        />
      </div>
    )
  }

  return (
    <div className="hidden relative md:block w-full rounded-[20px] border bg-white">
      <div className="overflow-x-auto overflow-y-visible no-scrollbar rounded-[20px]">
        <table className="w-full min-w-[1200px] text-sm border-separate border-spacing-0">
          {/* Header */}
          <thead className="bg-gray-100 text-[#101010] text-sm h-[52px]">
            <tr>
              {columns.map((col, i) => {
                const isAction = col.header === 'Action'

                return (
                  <th
                    key={i}
                    onClick={() => handleSort(col)}
                    className={clsx(
                      'text-left px-4 py-3 font-medium select-none whitespace-nowrap bg-[#F7F7F7]',
                      col.sortable && 'cursor-pointer',
                      col.headerClassName,

                      // Sticky Action Column
                      isAction &&
                        'sticky right-0 z-20 border-l border-gray-200 bg-[#F7F7F7] w-[85px]',
                    )}
                  >
                    <div
                      className={clsx(
                        'flex items-center gap-1 w-full',
                        col.headerClassName?.includes('text-right') && 'justify-end',
                        col.headerClassName?.includes('text-center') && 'justify-center',
                        !col.headerClassName && 'justify-start',
                      )}
                    >
                      {col.header}
                      <span className="text-xs">{renderSortIcon(col)}</span>
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>

          {/* Body */}
          <tbody className="relative z-0">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-6">
                  <Loader />
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr className="hover:bg-transparent">
                <td colSpan={columns.length} className="text-center py-6">
                  {emptyText}
                </td>
              </tr>
            ) : (
              data?.map((row, rowIndex) => (
                <tr key={rowIndex} className="hover:bg-gray-50 transition-all h-[54px]">
                  {columns?.map((col, colIndex) => {
                    const value = row[col.accessor]
                    const isAction = col.header === 'Action'

                    return (
                      <td
                        key={colIndex}
                        className={clsx(
                          'px-4 py-3 text-gray-700 max-w-[200px]',
                          rowIndex !== data.length - 1 && 'border-b border-gray-200',
                          col.className,

                          // Sticky Action Column
                          isAction &&
                            'sticky right-0 bg-white z-10 border-l border-gray-200 min-w-[85px]',
                        )}
                      >
                        {col.render
                          ? col.render(row)
                          : typeof value === 'string' && value.length > 30
                            ? `${value.slice(0, 50)}...`
                            : String(value)}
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
