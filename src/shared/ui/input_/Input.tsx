import React, { useId, useState } from 'react'
import clsx from 'clsx'
import type { InputPropsI } from './input.type'
import { crossCircle, eyeClose, eyeOpen, infoCircle } from '@/assets'

const Input: React.FC<InputPropsI> = ({
  id,
  label,
  startIcon,
  maxLength,
  error,
  className,
  type,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const generatedId = useId()
  const inputId = id || generatedId
  const hasError = Boolean(error)
  const isPassword = type === 'password'
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type

  return (
    <div className="w-full flex flex-col gap-1">
      {/* Label */}
      {label && (
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 text-sm font-medium text-gray-700"
        >
          {startIcon && <img src={startIcon} alt="start icon" className="w-4 h-4" />}
          {label}
        </label>
      )}
      <div className="relative">
        {/* Input */}
        <input
          id={inputId}
          type={inputType}
          aria-invalid={hasError}
          maxLength={maxLength}
          aria-describedby={hasError ? `${inputId}-error` : undefined}
          className={clsx(
            'w-full rounded-lg border px-[15px] py-[12px] text-sm outline-none transition-all m-0 p-0',
            'border-gray-300 bg-white',
            'focus:border-black focus:ring-1 focus:ring-black/20',
            hasError &&
              'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200',
            hasError && !error?.toLowerCase().includes('required') && 'bg-red-100',
            className,
          )}
          {...props}
        />

        {/*Eye Icon */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2"
          >
            <img src={showPassword ? eyeOpen : eyeClose} className="w-5 h-5 opacity-70" />
          </button>
        )}
      </div>

      {/* Error */}
      {hasError && (
        <span
          id={`${inputId}-error`}
          className="flex items-center gap-1 text-xs text-red-500"
        >
          <span className="text-sm">
            <img
              src={error?.includes('required') ? infoCircle : crossCircle}
              alt="error"
              className="w-3 h-3"
            />
          </span>
          {error}
        </span>
      )}
    </div>
  )
}

export default Input
