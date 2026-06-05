import { useLocation, useNavigate } from 'react-router-dom'
import { sidebarItems } from './sidebar.config'
import { useEffect, useRef, useState } from 'react'
import Button from '@/shared/ui/button/Button'
import { usePermission } from '@/shared/hooks/usePermission'

interface MobileMenuProps {
  isOpen: boolean
  close: () => void
}

const MobileMenu = ({ isOpen, close }: MobileMenuProps) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const { hasModuleAccess } = usePermission()
  const menuRef = useRef<HTMLDivElement | null>(null)


  const filteredItems = sidebarItems.filter((item) => {
    const parentAccess = item.permissions ? hasModuleAccess(item.permissions) : false

    const childAccess = item.children?.some((child) => hasModuleAccess(child.permissions))

    return parentAccess || childAccess
  })
  console.log(filteredItems)

  useEffect(() => {
    if (!isOpen) return
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        close()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, close])

  if (!isOpen) return null

  return (
    <div
      ref={menuRef}
      className="fixed left-0 w-full h-full bg-white shadow-md z-50 md:hidden">
      <nav className="p-4 space-y-3">
        {filteredItems?.map((item, i) => {
          const Icon = item.icon
          const isHovered = hovered === item.key
          const isActive = location.pathname === item.path || location.pathname.startsWith(item.path)
          const iconColor = isActive ? '#FFFFFF' : isHovered ? '#16A34A' : '#101010'

          return (
            <div
              key={i}
              onMouseEnter={() => setHovered(item.key)}
              onMouseLeave={() => setHovered(null)}
            >
              <Button
                icon={
                  <Icon
                    width={16}
                    height={16}
                    fill={iconColor}
                    className="flex-shrink-0 p-0"
                  />
                }
                buttonText={item.label}
                onClick={() => {
                  navigate(item.path)
                  close()
                }}
                fullWidth
                size="sm"
                isActive={isActive}
                btnStyle="Nav"
              />
            </div>
          )
        })}
      </nav>
    </div>
  )
}

export default MobileMenu
