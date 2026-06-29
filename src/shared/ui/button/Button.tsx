import React from 'react'
import clsx from 'clsx'
import type { ButtonPropsI } from './button.type'
import ButtonSpinner from './ButtonSpinner'

const Primary =
  'bg-primary text-white flex items-center justify-center  gap-[10px] font-semibold transition-all duration-200 focus:outline-none active:scale-[0.98]'
const Secondary =
  'bg-white border border-primary text-primary flex items-center justify-center  gap-[5px] font-semibold transition-all duration-200 focus:outline-none active:scale-[0.98]s'
const Nav =
  'flex items-center gap-[8px] px-[8px] py-[10px]  text-sm font-medium transition-all duration-200'
const Filter =
  'bg-white text-black/80 border border-gray-300 flex items-center justify-center  gap-[5px] font-semibold'

const activeStyles = 'hover:brightness-105 cursor-pointer'
const disabledStyles = 'cursor-not-allowed opacity-60'
const navHover = 'hover:bg-green-100 hover:text-primary'
const navActive = 'bg-primary text-white'

const sizeStyles = {
  sm: 'px-[20px] py-[12px] text-sm h-[36px]',
  md: 'px-[20px] py-[12px] text-base h-[40px]',
  lg: 'px-[20px] py-[12px] text-lg h-[43px]',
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
  icon,
  iconPosition = 'left',
  iconOnly = false,
  iconClassName,
  isActive = false,
  radius = 'default',
  hideTextOnMobile = false,
  ...props
}) => {
  const isDisabled = disabled || isLoading
  const radiusStyles = {
    default: 'rounded-[8px]',
    pill: 'rounded-[53px]',
  }
  const isMobileIconOnly = hideTextOnMobile && !!icon

  const buttonVariantClass = {
    Primary,
    Secondary,
    Filter,
    Nav,
  }[btnStyle]

  const buttonStateClass = btnStyle === 'Nav' ? (isActive ? navActive : navHover) : ''

  const buttonSizeClass =
    iconOnly && btnStyle !== 'Nav'
      ? 'bg-transparent border-none p-0 flex items-center justify-center'
      : sizeStyles[size]

  const iconOnlyClass =
    btnStyle === 'Nav' && iconOnly
      ? 'w-[36px] flex items-center justify-center'
      : iconOnly
        ? iconOnlyStyles[size]
        : sizeStyles[size]

  const renderIcon = () => {
    if (!icon) return null

    if (typeof icon === 'string') {
      return (
        <img
          src={icon}
          alt="icon"
          className={clsx('w-4 h-4 object-contain', iconClassName)}
        />
      )
    }

    return icon
  }

  return (
    <button
      className={clsx(
        buttonVariantClass,
        buttonStateClass,
        radiusStyles[radius],
        buttonSizeClass,
        iconOnlyClass,
        isMobileIconOnly &&
          'max-md:w-[44px] max-md:h-[44px] max-md:px-0 max-md:justify-center max-md:gap-0',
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
        {!iconOnly && !isLoading && icon && iconPosition === 'left' && renderIcon()}

        {/* Text */}
        {!iconOnly && buttonText && (
          <span
            className={clsx(
              'whitespace-nowrap transition-all duration-200',
              hideTextOnMobile && 'max-md:hidden',
            )}
          >
            {buttonText}
          </span>
        )}

        {/* Icon Right */}
        {!iconOnly && !isLoading && icon && iconPosition === 'right' && renderIcon()}

        {/* Icon Only */}
        {iconOnly && !isLoading && renderIcon()}
      </>
    </button>
  )
}

export default Button
