import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import type { DropdownProps } from './dropdown.types'
import Checkbox from '../checkbox/Checkbox'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useOpen } from '@/shared/hooks/useOpen'

const Dropdown = <T extends Record<string, unknown>>(props: DropdownProps<T>) => {
  const {
    options,
    value,
    onChange,
    isMulti,
    placeholder = 'Select...',
    label,
    error,
    isSearchable = false,
    searchValue,
    onSearch,
    disabled,
    Required,
    className,
    labelKey = 'label' as Extract<keyof T, string>,
    valueKey = 'value' as Extract<keyof T, string>,
  } = props

  const [internalSearch, setInternalSearch] = useState('')
  const isControlledSearch = searchValue !== undefined
  const currentSearch = isControlledSearch ? searchValue : internalSearch

  const containerRef = useRef<HTMLDivElement>(null)
  const { isOpen, toggle, closeModal } = useOpen()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeModal()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [closeModal])

  const getLabel = (option: T) => option[labelKey]
  const getValue = (option: T) => option[valueKey]

  const isSelected = (option: T) => {
    if (isMulti) {
      return value.some((v) => getValue(v) === getValue(option))
    }

    return value ? getValue(value) === getValue(option) : false
  }

  const handleSelect = (option: T) => {
    if (isMulti) {
      const exists = value.some((v) => getValue(v) === getValue(option))

      const newValue = exists
        ? value.filter((v) => getValue(v) !== getValue(option))
        : [...value, option]

      onChange(newValue)
    } else {
      onChange(option)
      closeModal()
    }
  }

  const handleSearchChange = (val: string) => {
    if (onSearch) onSearch(val)
    else setInternalSearch(val)
  }

  const renderValue = () => {
    if (isMulti) {
      if (!value.length) return placeholder

      const labels = value.map((v) => String(getLabel(v)))

      if (labels.length <= 3) return labels.join(', ')

      const visible = labels.slice(0, 3).join(', ')
      const remaining = labels.length - 3

      return `${visible}, +${remaining} ${remaining === 1 ? 'item' : 'items'}`
    }

    return value ? String(getLabel(value)) : placeholder
  }

  const filteredOptions = options.filter((option) =>
    String(getLabel(option)).toLowerCase().includes(currentSearch.toLowerCase()),
  )

  const isAllSelected = !!(
    isMulti &&
    filteredOptions.length > 0 &&
    filteredOptions.every((opt) => value.some((v) => getValue(v) === getValue(opt)))
  )

  const handleSelectAll = () => {
    if (!isMulti) return

    if (isAllSelected) {
      const remaining = value.filter(
        (v) => !filteredOptions.some((opt) => getValue(opt) === getValue(v)),
      )

      onChange(remaining)
    } else {
      const newValues = [...value]

      filteredOptions.forEach((opt) => {
        if (!newValues.some((v) => getValue(v) === getValue(opt))) {
          newValues.push(opt)
        }
      })

      onChange(newValues)
    }
  }

  return (
    <div ref={containerRef} className="w-full  z-30   flex flex-col gap-1 relative">
      <div className='flex gap-1'>
        {label && <label className="text-sm font-medium">{label}</label>}
         {Required && (
            <span className="text-red-500 text-sm font-bold  mt-[1px] ">*</span>
          )}

      </div>
      

      <div
        onClick={() => !disabled && toggle()}
        className={clsx(
          'border rounded-lg px-4 py-2.5 text-sm cursor-pointer bg-white flex items-center justify-between',
          error ? 'border-red-500' : 'border-gray-300',
          disabled && 'opacity-50 cursor-not-allowed',
          className,
        )}
      >
        <span className="truncate text-gray-700">{renderValue()}</span>
        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </div>

      {isOpen && (
        <div className="absolute top-full mt-1 w-full bg-white border rounded-lg shadow-lg  ">
          {isSearchable && (
            <input
              value={currentSearch}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search..."
              className="w-full px-3  py-2 border-b outline-none text-sm"
            />
          )}

          {isMulti && (
            <div
              onClick={handleSelectAll}
              className="px-4 py-2 cursor-pointer text-sm border-b bg-gray-50 hover:bg-gray-100 flex gap-2"
            >
              <Checkbox isSelected={() => isAllSelected} option={{} as T} />
              <span>
                {isAllSelected
                  ? 'Deselect All'
                  : `Select All (${filteredOptions.length})`}
              </span>
            </div>
          )}

          <div className="max-h-40 overflow-y-auto">
            {filteredOptions.length === 0 ? (
              <div className="px-4 py-2 text-sm text-gray-500">No results found</div>
            ) : (
              filteredOptions.map((option) => {
                const selected = isSelected(option)

                return (
                  <div
                    key={String(getValue(option))}
                    onClick={() => handleSelect(option)}
                    className={clsx(
                      'px-4 py-2 cursor-pointer text-sm hover:bg-gray-100 flex items-center gap-2',
                      selected && 'bg-gray-100 font-medium',
                    )}
                  >
                    {isMulti && <Checkbox isSelected={isSelected} option={option} />}
                    <span>{String(getLabel(option))}</span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
}

export default Dropdown
