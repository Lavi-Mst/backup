import React, { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import FilterDropdown from '../filter_/FilterDropdown'
import { useOpen } from '@/shared/hooks/useOpen'
import Button from '@/shared/ui/button/Button'
import { SlidersHorizontal } from 'lucide-react'

interface ActionButton {
  label: string
  onClick: () => void
  variant?: 'Primary' | 'Secondary'
  icon?: React.ReactNode
}

interface FilterOption {
  label: string
  value: string
}

interface PageHeaderProps {
  title: string
  titleClassName: string

  pathStepper?: string

  showSearch?: boolean
  searchValue?: string
  onSearchChange?: (value: string) => void

  showFilter?: boolean
  filterOptions?: FilterOption[]
  onApplyFilter?: (selected: string[]) => void

  actions?: ActionButton[]
  className?: string
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  titleClassName = '',
  showSearch = false,
  searchValue = '',
  onSearchChange,
  pathStepper = '',
  showFilter = false,
  filterOptions = [],
  onApplyFilter,
  actions = [],
  className,
}) => {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const filterRef = useRef<HTMLDivElement | null>(null)
  const {
    isOpen: showFilterDropdown,
    closeModal: closeFilterDropdown,
    toggle: toggleFilterDropdown,
  } = useOpen()

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(e.target as Node)) {
        closeFilterDropdown()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={clsx('flex items-center justify-between bg-white px-4 py-3', className)}
    >
      {/* LEFT */}
      <div className="flex flex-col">
        <h1 className={clsx('font-semibold text-black m-0', titleClassName)}>{title}</h1>
        <h2 className="text-xs text-gray-400">{pathStepper}</h2>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-3">
        {/* Search */}
        {showSearch && (
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="Search"
            className="h-[36px] px-3 border border-gray-300 rounded-md text-sm focus:outline-none"
          />
        )}

        {/* Filter */}
        {showFilter && (
          <div className="relative" ref={filterRef}>
            <Button
              buttonText="Filter"
              size="sm"
              onClick={toggleFilterDropdown}
              btnStyle={selectedFilters.length ? 'Secondary' : 'Filter'}
              className="h-[40px] gap-[5px]"
              icon={<SlidersHorizontal size={16} />}
            />

            {showFilterDropdown && (
              <div className="absolute right-0 mt-2 z-50">
                <FilterDropdown
                  options={filterOptions}
                  selectedValues={selectedFilters}
                  onChange={(updated) => setSelectedFilters(updated)}
                  onApply={(selected) => {
                    onApplyFilter?.(selected)
                    closeFilterDropdown()
                  }}
                  onClear={() => {
                    setSelectedFilters([])
                  }}
                />
              </div>
            )}
          </div>
        )}

        {/* Actions (Multiple Buttons) */}
        {actions?.map((btn, index) => (
          <div key={index}>
            <Button
              buttonText={btn.label}
              size="sm"
              icon={btn.icon}
              onClick={btn.onClick}
              btnStyle={btn.variant === 'Secondary' ? 'Secondary' : 'Primary'}
              className="h-[40px]"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default PageHeader
