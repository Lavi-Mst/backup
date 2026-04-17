import React from 'react'
import clsx from 'clsx'
import type { ButtonPropsI } from './button.type'
import ButtonSpinner from './ButtonSpinner'

const Primary =
  'bg-primary text-white flex items-center justify-center rounded-[8px] gap-[10px] font-semibold transition-all duration-200 focus:outline-none active:scale-[0.98]'
const Secondary =
  'bg-white border border-primary text-primary flex items-center justify-center rounded-[8px] gap-[10px] font-semibold transition-all duration-200 focus:outline-none active:scale-[0.98]s'
const Nav =
  'flex items-center gap-[5px] px-[10px] py-[10px] rounded-[8px] text-sm font-medium transition-all duration-200'
const Filter =
  'bg-white text-black border border-gray-300 flex items-center justify-center rounded-[8px] gap-[5px] font-semibold'

const activeStyles = 'hover:brightness-105 cursor-pointer'
const disabledStyles = 'cursor-not-allowed opacity-60'
const navHover = 'hover:bg-green-100 hover:text-primary'
const navActive = 'bg-primary text-white'

const sizeStyles = {
  sm: 'px-[15px] py-[12px] text-sm h-[36px]',
  md: 'px-[15px] py-[12px] text-base h-[40px]',
  lg: 'px-[15px] py-[12px] text-lg h-[43px]',
}

const iconOnlyStyles = {
  sm: 'w-[28px] h-[28px]',
  md: 'w-[43px] h-[43px]',
  lg: 'w-[48px] h-[48px]',
}

const Button: React.FC<ButtonPropsI> = ({
  buttonText,
  size = 'md',
  isLoading = false,
  disabled,
  btnStyle = 'Primary',
  fullWidth,
  className,
  classNameIconOnly,
  icon,
  iconPosition = 'left',
  iconOnly = false,
  isActive = false,
  ...props
}) => {
  const isDisabled = disabled || isLoading

  return (
    <button
      className={clsx(
        btnStyle === 'Primary' && !iconOnly && Primary,
        btnStyle === 'Secondary' && !iconOnly && Secondary,
        btnStyle === 'Filter' && Filter,
        btnStyle === 'Nav' && Nav,
        btnStyle === 'Nav' && !isActive && navHover,
        btnStyle === 'Nav' && isActive && navActive,
        iconOnly && btnStyle !== 'Nav'
          ? 'bg-transparent border-none p-0 flex items-center justify-center'
          : sizeStyles[size],

        btnStyle === 'Nav' && iconOnly
          ? 'w-[36px] flex items-center justify-center'
          : iconOnly
            ? iconOnlyStyles[size]
            : sizeStyles[size],
        isDisabled ? disabledStyles : activeStyles,
        fullWidth && !iconOnly && 'w-full',
        className,
      )}
      disabled={isDisabled}
      {...props}
    >
      <>
        {/* Loader */}
        {isLoading && <ButtonSpinner />}

        {/* Icon Left */}
        {!iconOnly && !isLoading && icon && iconPosition === 'left' && icon}

        {/* Text */}
        <span
          className={clsx(
            'whitespace-nowrap transition-all duration-300',
            iconOnly
              ? `opacity-0 w-0 overflow-hidden ${classNameIconOnly || ''}`
              : 'opacity-100 w-auto',
          )}
        >
          {buttonText}
        </span>

        {/* Icon Right */}
        {!iconOnly && !isLoading && icon && iconPosition === 'right' && icon}

        {/* Icon Only */}
        {iconOnly && !isLoading && icon}
      </>
    </button>
  )
}

export default Button
