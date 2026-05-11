import React, { useId } from 'react'
import clsx from 'clsx'
import type { SelectProps } from './select.type'

const Select: React.FC<SelectProps> = ({
  id,
  label,
  options,
  error,
  className,
  ...props
}) => {
  const generatedId = useId()
  const selectId = id || generatedId
  const hasError = Boolean(error)

  return (
    <div className="w-full flex flex-col gap-1">
      {/* Label */}
      {label && (
        <label htmlFor={selectId} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Select */}
      <select
        id={selectId}
        className={clsx(
          'w-full rounded-lg border px-[10px] py-[6px] text-sm outline-none transition-all',
          'border-gray-300 bg-white',
          'focus:border-black focus:ring-1 focus:ring-black/20',
          hasError && 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200',
          className,
        )}
        {...props}
      >
        <option value="">Select</option>

        {options.map((opt) => (
          <option key={opt.value} value={String(opt.value)}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Error */}
      {hasError && <span className="text-xs text-red-500">{error}</span>}
    </div>
  )
}

export default Select
