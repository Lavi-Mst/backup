import React, { useId } from 'react'
import clsx from 'clsx'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  className?: string
  Required?: boolean
   trimStart?: boolean
  trimEnd?: boolean
  trim?: boolean
}

const Textarea: React.FC<TextareaProps> = ({
  id,
  label,
  error,
  trim = false,
  trimStart = false,
  trimEnd = false,
  className,
  Required,
  ...props
}) => {
  const generatedId = useId()
  const textareaId = id || generatedId
  const hasError = Boolean(error)

  return (
    <div className="w-full flex flex-col gap-1">
      {/* Label */}
      {label && (
        <div className="flex">
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-gray-700"
          >
            {label}
          </label>

          {Required && (
            <span className="text-red-500 text-[12px] font-bold ml-1">*</span>
          )}
        </div>
      )}

      {/* Textarea */}
      <textarea
        id={textareaId}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${textareaId}-error` : undefined}
        className={clsx(
          'w-full rounded-lg border px-[15px] py-[12px] text-sm outline-none transition-all resize-none',
          'border-gray-300 bg-white',
          'focus:border-black focus:ring-1 focus:ring-black/20',
          hasError &&
            'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200',
          className,
        )}
        {...props}
        onChange={(e) => {
            let value = e.target.value
            if (trim) {
              value = value.trim()
            }
            if (trimEnd) {
              value = value.trimEnd()
            }
            if (trimStart) {
              value = value.trimStart()
            }
            e.target.value = value

            props.onChange?.(e)
          }}
      />

      {/* Error */}
      {hasError && (
        <span
          id={`${textareaId}-error`}
          className="text-xs text-red-500"
        >
          {error}
        </span>
      )}
    </div>
  )
}

export default Textarea