import React from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import clsx from 'clsx'

interface PermissionNodeProps {
  id: string
  label: string
  checked: boolean
  expanded?: boolean
  hasChildren?: boolean
  children?: React.ReactNode
  onCheck: (checked: boolean) => void
  onToggle?: () => void
  className?: string
  onEdit?: (value: string) => void
  onDelete?: () => void
}

interface CheckboxProps {
  checked: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  id: string
}

const Checkbox = ({ checked, onChange, id }: CheckboxProps) => {
  return (
    <label
      htmlFor={id}
      className="relative inline-flex cursor-pointer"
      onClick={(e) => e.stopPropagation()}
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />

      <div
        className={clsx(
          'w-4 h-4 rounded border flex items-center justify-center transition-all duration-200',
          checked ? 'bg-primary border-primary' : 'border-gray-300 bg-white',
        )}
      >
        <span
          className={clsx(
            'text-white text-[10px] leading-none transition-opacity duration-200',
            checked ? 'opacity-100' : 'opacity-0',
          )}
        >
          ✓
        </span>
      </div>
    </label>
  )
}

const PermissionNode = ({
  id,
  label,
  checked,
  expanded = false,
  hasChildren = false,
  children,
  onCheck,
  onToggle,
  className = '',
}: PermissionNodeProps) => {
  return (
    <div
      className={clsx(
        'border-b border-gray-200 last:border-b-0 bg-white transition-all duration-200 p-4 ',
        className,
      )}
    >
      <>
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          {/* Left */}
          <div className="flex items-center gap-2">
            <Checkbox
              id={id}
              checked={checked}
              onChange={(e) => onCheck(e.target.checked)}
            />

            <span className="text-black text-xs font-medium">{label}</span>
          </div>

          {/* Expand Icon */}
          {hasChildren && (
            <div
              onClick={(e) => {
                e.stopPropagation()
                onToggle?.()
              }}
              className="cursor-pointer flex items-center justify-center"
            >
              {expanded ? (
                <ChevronUp size={18} className="text-gray-500 shrink-0" />
              ) : (
                <ChevronDown size={18} className="text-gray-500 shrink-0" />
              )}
            </div>
          )}
        </div>

        {/* Children */}
        {expanded && children && (
          <div className="mt-4 flex flex-col gap-3">{children}</div>
        )}
      </>
    </div>
  )
}

export default PermissionNode
