import React, { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { useOpen } from '@/shared/hooks/useOpen'
import Button from '@/shared/ui/button/Button'
import { Search } from 'lucide-react'
import type { PageHeaderPropsI } from './pageHeader.type'
import Input from '@/shared/ui/input/Input'
import { leftArrow } from '@/assets'

import ActionsBtn from './ActionsBtn'
import TooltipText from '../tooltip/TooltipText'
import { LENGTH_CONSTANT } from '@/shared/constants/length_constant'
const PageHeader: React.FC<PageHeaderPropsI> = ({
  title,
  breadcrumbs,
  titleClassName = '',
  showSearch = false,
  searchValue = '',
  isToolTip = false,
  onSearchChange,
  showFilter = false,
  showBackButton = false,
  handleBackButton,
  tooltipText,
  filterOptions = [],
  onApplyFilter,
  actions = [],
  className,
  selectedFilters,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false)
  const desktopFilterRef = useRef<HTMLDivElement | null>(null)
  const mobileFilterRef = useRef<HTMLDivElement | null>(null)

  const {
    isOpen: showFilterDropdown,
    closeModal: closeFilterDropdown,
    toggle: toggleFilterDropdown,
  } = useOpen()

  const handleToggleFilter = () => {
    toggleFilterDropdown()
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node
      const clickedInsideDesktop = desktopFilterRef.current?.contains(target) ?? false
      const clickedInsideMobile = mobileFilterRef.current?.contains(target) ?? false
      if (!clickedInsideDesktop && !clickedInsideMobile) {
        closeFilterDropdown()
      }
    }

    document.addEventListener('click', handleClickOutside)

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [closeFilterDropdown])

  return (
    <div className={clsx('flex  flex-col gap-3 bg-white py-6 pb-5', className)}>
      {/* ROW 1 → TITLE */}
      <div className="flex items-center gap-2 sm:justify-between">
        <div className="flex items-center gap-2 leading-none">
          {showBackButton && (
            <Button
              size="sm"
              iconOnly
              icon={leftArrow}
              iconClassName="w-6 h-6"
              onClick={() => handleBackButton?.()}
              className="mb-5"
            />
          )}
          <div className="flex flex-col gap-1">
            <div className="flex gap-2 ">
              <h1 className={clsx('font-medium text-black m-0', titleClassName)}>
                {title}
              </h1>
              {isToolTip && (
                <TooltipText text={tooltipText} hidden={false} className={'mb-1'} />
              )}
            </div>
            {!!breadcrumbs?.length && (
              <div className="flex items-center flex-wrap text-xs text-black/50 gap-1 cursor-pointer">
                {breadcrumbs.map((item, index) => {
                  const isLast = index === breadcrumbs.length - 1

                  return (
                    <React.Fragment key={item.label}>
                      {item.href && !isLast ? (
                        <button
                          onClick={() => (window.location.href = item.href!)}
                          className="hover:text-gray-600 transition text-black/50"
                        >
                          {item.label}
                        </button>
                      ) : (
                        <span className={clsx(isLast && 'text-black/80 font-medium')}>
                          {item.label}
                        </span>
                      )}

                      {!isLast && <span>{'>'}</span>}
                    </React.Fragment>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP RIGHT SIDE */}
        <div
          className={clsx(
            'hidden md:flex items-center gap-2 ml-auto',
            !showSearch && 'justify-end',
          )}
        >
          {/* Desktop Search */}
          {/* {showSearch && (
            <div className="hidden md:block w-[320px] md:w-[240px] lg:w-[380px] min-w-[260px]">
              <Input
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Search"
                className="h-[44px] w-full !rounded-[32px] !bg-gray-100 !text-black/80 !border-gray-100 placeholder:!text-black/80"
                inputStartIcon={<Search size={14} className="text-black/80" />}
              />
            </div>
          )} */}

          {showSearch && (
            <div
              className={clsx(
                'hidden md:block transition-all duration-300 ease-in-out',
                isSearchFocused ? 'w-[280px] lg:w-[380px]' : 'w-[200px] lg:w-[200px]',
              )}
            >
              <Input
                value={searchValue}
                onChange={(e) => onSearchChange?.(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                placeholder="Search"
                maxLength={LENGTH_CONSTANT.LIMIT.SEARCH}
                className="h-[44px] w-full !rounded-[32px] !bg-gray-100 !text-black/80 !border-gray-100 placeholder:!text-black/80"
                inputStartIcon={<Search size={14} className="text-black/80" />}
              />
            </div>
          )}

          <ActionsBtn
            actions={actions}
            showSearch={showSearch}
            showFilter={showFilter}
            ref={desktopFilterRef}
            handleToggleFilter={handleToggleFilter}
            selectedFilters={selectedFilters}
            showFilterDropdown={showFilterDropdown}
            filterOptions={filterOptions}
            closeFilterDropdown={closeFilterDropdown}
            onApplyFilter={onApplyFilter}
          />
        </div>
      </div>

      {/* ROW 2 → FILTER + ACTIONS (MOBILE ONLY) */}
      <div className="flex items-center gap-2 md:hidden w-full">
        {showSearch && (
          <div className="md:hidden w-full">
            <Input
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder="Search"
              className="md:hidden h-[44px] w-full !rounded-[32px] !bg-gray-100 !text-black/80 !border-gray-100 placeholder:!text-black/80"
              inputStartIcon={<Search size={14} className="text-black/80" />}
            />
          </div>
        )}
        <ActionsBtn
          actions={actions}
          showSearch={showSearch}
          showFilter={showFilter}
          fullWidth={true}
          ref={mobileFilterRef}
          handleToggleFilter={handleToggleFilter}
          selectedFilters={selectedFilters}
          showFilterDropdown={showFilterDropdown}
          filterOptions={filterOptions}
          closeFilterDropdown={closeFilterDropdown}
          onApplyFilter={onApplyFilter}
        />
      </div>

      {/* ROW 3 → SEARCH (MOBILE ONLY) */}
    </div>
  )
}

export default PageHeader
