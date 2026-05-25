import React from 'react'
import clsx from 'clsx'
import Checkbox from '@/shared/ui/checkbox/Checkbox'
import Button from '@/shared/ui/button/Button'

interface FilterOption {
  label: string
  value: string
  group?: string
}

interface FilterDropdownProps {
  options: FilterOption[]
  selectedValues: string[]
  onChange: (values: string[]) => void
  onClear: () => void
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  options,
  selectedValues,
  onChange,
  onClear,
}) => {
  const handleToggle = (option: FilterOption) => {
    const isChecked = selectedValues.includes(option.value)

    let updatedValues: string[] = []

    if (isChecked) {
      updatedValues = selectedValues.filter((v) => v !== option.value)
    } else if (option.group) {
      const filtered = selectedValues.filter((val) => {
        const opt = options.find((o) => o.value === val)
        return opt?.group !== option.group
      })

      updatedValues = [...filtered, option.value]
    } else {
      updatedValues = [...selectedValues, option.value]
    }
    onChange(updatedValues)
  }
  return (
    <div className="max-w-[220px] min-w-[136px] bg-white px-4 rounded-[16px]  border">
      {options.map((option) => {
        // const isChecked = selectedValues.includes(option.value)

        return (
          <div
            key={option.value}
            onClick={() => handleToggle(option)}
            className={clsx(
              'flex items-center gap-2 py-4 cursor-pointer transition-all',
              'border-b border-gray-200 last:border-b-0',
              // isChecked && 'bg-gray-100 border-gray-300',
            )}
          >
            <Checkbox
              option={option.value}
              isSelected={(val) => selectedValues.includes(val)}
            />
            <span className="text-sm text-black">{option.label}</span>
          </div>
        )
      })}

      {selectedValues.length > 0 && (
        <div className="mt-3 mb-4">
          <Button
            onClick={onClear}
            buttonText="Clear"
            fullWidth
            btnStyle="Secondary"
            size="sm"
            radius="pill"
          />
        </div>
      )}
    </div>
  )
}

export default FilterDropdown
