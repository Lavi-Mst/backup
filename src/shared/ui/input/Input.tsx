import React, { useId, useState } from 'react'
import clsx from 'clsx'
import type { InputPropsI } from './input.type'
import { crossCircle, eyeClose, eyeOpen, info, infoCircle } from '@/assets'

const Input: React.FC<InputPropsI> = ({
  id,
  label,
  trim = false,
  trimStart = false,
  trimEnd = false,
  startIcon,
  maxLength,
  error,
  className,
  filterType,
  inputStartIcon,
  type,
  toolTip,
  Required,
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
        <div className="flex">
          <label
            htmlFor={inputId}
            className="flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            {startIcon && <img src={startIcon} alt="start icon" className="w-4 h-4" />}
            {label}
          </label>
          {Required && (
            <span className="text-red-500 text-[12px] font-bold ml-1 ">*</span>
          )}
          {toolTip && (
            <div className="relative ml-1 group inline-block">
              <div className="absolute bottom-3 left-1/2 z-10 mb-2  hidden -translate-x-1/2 rounded-md bg-black px-2 py-1 text-xs text-white shadow-md whitespace-nowrap group-hover:block">
                {toolTip}
              </div>

              <img
                src={info}
                height={15}
                width={15}
                className="hover:cursor-pointer"
                alt="info"
              />
            </div>
          )}
        </div>
      )}
      <div className="relative">
        {inputStartIcon && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 flex items-center">
            {inputStartIcon}
          </span>
        )}
        {/* Input */}
        <input
          id={inputId}
          type={inputType}
          aria-invalid={hasError}
          maxLength={maxLength}
          aria-describedby={hasError ? `${inputId}-error` : undefined}
          className={clsx(
            'w-full rounded-lg border py-[12px] text-sm outline-none transition-all',
            'border-gray-300 bg-white',
            'focus:border-black focus:ring-1 focus:ring-black/20',
            inputStartIcon ? 'pl-9 pr-3' : 'px-[15px]',
            hasError &&
              'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-200',
            hasError && !error?.toLowerCase().includes('required') && 'bg-red-100',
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
            // alphabet

            if (filterType === 'alpha') {
              value = value.replace(/[^a-zA-Z ]/g, '').replace(/\s{2,}/g, ' ')
            }
            // number

            if (filterType === 'number') {
              value = value.replace(/([+-])\1+/g, '$1').replace(/[^0-9+-]/g, '')
            }
            // both number and alphabet

            if (filterType === 'alphanumeric') {
              value = value.replace(/[^a-zA-Z0-9 @/.]/g, '').replace(/\s{2,}/g, ' ')
            }
            e.target.value = value

            props.onChange?.(e)
          }}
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
