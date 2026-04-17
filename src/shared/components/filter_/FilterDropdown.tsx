import React from 'react'
import clsx from 'clsx'
import Checkbox from '@/shared/ui/checkbox_/Checkbox'
import Button from '@/shared/ui/button_/Button'

interface FilterOption {
  label: string
  value: string
}

interface FilterDropdownProps {
  options: FilterOption[]
  selectedValues: string[]
  onChange: (values: string[]) => void
  onApply: (selected: string[]) => void
  onClear: () => void
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  options,
  selectedValues,
  onChange,
  onApply,
  onClear,
}) => {
  return (
    <div className="w-[220px] bg-white p-3 rounded-[16px]  border">
      {options.map((option) => {
        const isChecked = selectedValues.includes(option.value)

        const toggleOption = () => {
          if (isChecked) {
            onChange(selectedValues.filter((v) => v !== option.value))
          } else {
            onChange([...selectedValues, option.value])
          }
        }

        return (
          <div
            key={option.value}
            onClick={toggleOption}
            className={clsx(
              'flex items-center gap-2 px-3 py-2 rounded-[10px] cursor-pointer border transition-all mt-2',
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

      <div className="flex flex-col gap-2 mt-2">
        {selectedValues.length > 0 && (
          <Button
            onClick={onClear}
            buttonText="Clear"
            fullWidth
            btnStyle="Secondary"
            size="sm"
          />
        )}

        <Button
          onClick={() => onApply(selectedValues)}
          buttonText="Apply Filter"
          fullWidth
          size="sm"
          disabled={!selectedValues.length}
        />
      </div>
    </div>
  )
}

export default FilterDropdown
