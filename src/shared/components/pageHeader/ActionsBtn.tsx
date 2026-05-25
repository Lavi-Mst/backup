import Button from '@/shared/ui/button/Button'
import clsx from 'clsx'
import type { ActionBtnI } from './pageHeader.type'
import FilterDropdown from '../filter/FilterDropdown'
import { filter } from '@/assets'

const ActionsBtn: React.FC<ActionBtnI> = ({
  actions,
  showSearch,
  fullWidth = false,
  showFilter,
  ref,
  handleToggleFilter,
  selectedFilters,
  showFilterDropdown,
  filterOptions,
  onApplyFilter,
}) => {
  console.log('Selcted Filters in ActionsBtn: ', selectedFilters)
  return (
    <>
      {showFilter && (
        <div className="relative" ref={ref}>
          <Button
            buttonText="Filter"
            size="sm"
            onClick={handleToggleFilter}
            btnStyle={selectedFilters?.length ? 'Secondary' : 'Filter'}
            className={clsx(
              'h-[44px] text-sm gap-1',
              selectedFilters?.length && 'border-primary',
            )}
            icon={filter}
            radius="pill"
            fullWidth={fullWidth}
            iconClassName={clsx('!w-3.5 !h-3.5')}
          />

          {showFilterDropdown && (
            <div
              className="absolute right-0 mt-2 z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <FilterDropdown
                options={filterOptions}
                selectedValues={selectedFilters || []}
                onChange={onApplyFilter || (() => {})}
                onClear={() => {
                  onApplyFilter?.([])
                }}
              />
            </div>
          )}
        </div>
      )}
      {actions?.map((btn, index) => {
        if (btn.children?.length) {
          return (
            <div key={index} className="relative group">
              <Button
                buttonText={btn.label}
                icon={btn.icon}
                iconPosition={btn?.iconPosition}
                size="sm"
                btnStyle="Secondary"
                radius="pill"
                className="h-[33px] text-sm gap-1"
                fullWidth={fullWidth}
              />

              <div className="absolute right-0 top-full pt-1 hidden group-hover:block z-50">
                <div className="min-w-[178px] rounded-md border border-gray-200 bg-white shadow-lg overflow-hidden">
                  {btn.children.map((child, childIndex) => (
                    <button
                      key={childIndex}
                      onClick={child.onClick}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors"
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )
        }

        return (
          <Button
            key={index}
            buttonText={btn.label}
            size="sm"
            icon={btn.icon}
            onClick={btn.onClick}
            iconPosition={btn?.iconPosition}
            btnStyle={btn.variant === 'Secondary' ? 'Secondary' : 'Primary'}
            className={clsx(
              'h-[44px] text-sm gap-1',
              !showSearch && index === 0 && 'ml-auto',
            )}
            disabled={btn?.disabled}
            fullWidth={fullWidth}
            radius="pill"
          />
        )
      })}
    </>
  )
}

export default ActionsBtn
