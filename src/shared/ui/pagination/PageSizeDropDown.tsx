import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

type PageSizeDropdownProps = {
  limit: number
  onChange: (value: number) => void
}

const PageSizeDropdown = ({ limit, onChange }: PageSizeDropdownProps) => {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const options = [10, 20, 50]

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 border rounded-3xl pl-2 py-1 text-xs bg-white hover:border-gray-400 w-[93px] h-[24px]"
      >
        {limit} / page
        <ChevronDown size={14} />
      </button>

      {/* Dropdown (UPWARD) */}
      {open && (
        <div className="absolute bottom-full mb-1 w-full bg-white border rounded-xl shadow-md z-10 overflow-hidden py-0">
          {options?.map((opt) => (
            <div
              key={opt}
              onClick={() => {
                onChange(opt)
                setOpen(false)
              }}
              className={`
                px-2 py-1 text-xs cursor-pointer hover:bg-gray-100 rounded-3xl
                ${limit === opt ? 'bg-primary/10 text-primary' : ''}
              `}
            >
              {opt} / page
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PageSizeDropdown
