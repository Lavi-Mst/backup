import { useLocation, useNavigate } from 'react-router-dom'
import { sidebarItems, type SidebarChildItem, type SidebarItem } from './sidebar.config'
import { useEffect, useRef, useState } from 'react'
import { usePermission, Button } from '@/shared'
import { X } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  close: () => void
}

const MobileMenu = ({ isOpen, close }: MobileMenuProps) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { hasModuleAccess } = usePermission()
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null)

  const toggleMenu = (key: string) => {
    setExpandedMenu((prev) => (prev === key ? null : key))
  }

  const filteredItems = sidebarItems.filter((item) => {
    const parentAccess = item.permissions ? hasModuleAccess(item.permissions) : false
    const childAccess = item.children?.some((child) => hasModuleAccess(child.permissions))
    return parentAccess || childAccess
  })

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

  const getVisibleChildren = (children: SidebarChildItem[] = []) => {
    return children.filter((child) => hasModuleAccess(child.permissions))
  }

  const isParentActive = (item: SidebarItem) => {
    if (item.path) {
      return location.pathname.startsWith(item.path)
    }

    return item.children?.some((child) => location.pathname.startsWith(child.path))
  }

  return (
    <div
      ref={menuRef}
      className="fixed left-0 w-full h-full bg-white shadow-md z-50 md:hidden"
    >
      <nav className="p-6 space-y-3">
        <div className="flex justify-between">
          <h2 className="text-2xl mb-5">Menu</h2>
          <Button
            className="pb-2"
            iconOnly
            icon={<X size={26} color="black" />}
            onClick={close}
          />
        </div>

        <div className="border rounded-3xl overflow-hidden bg-white">
          {filteredItems.map((item) => {
            const Icon = item.icon
            const children = getVisibleChildren(item.children)
            const hasChildren = children.length > 0
            const active = isParentActive(item)
            const expanded = expandedMenu === item.key

            return (
              <div key={item.key} className="border-b last:border-none">
                {/* Parent */}

                <button
                  onClick={() => {
                    if (hasChildren) {
                      toggleMenu(item.key)
                    } else {
                      navigate(item.path!)
                      close()
                    }
                  }}
                  className={`
                  w-full
                  flex
                  items-center
                  justify-between
                  px-5
                  h-14
                  transition-colors
                  ${active ? 'bg-[#EAF8F1] text-[#00A651]' : 'bg-white text-black'}
                `}
                >
                  <div className="flex items-center gap-3">
                    <Icon width={18} height={18} fill={active ? '#00A651' : '#111'} />
                    <span className="font-medium">{item.label}</span>
                  </div>

                  {hasChildren && (
                    <svg
                      className={`transition-transform ${expanded ? 'rotate-180' : ''}`}
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                    </svg>
                  )}
                </button>

                {/* Children */}

                {hasChildren && expanded && (
                  <div className="bg-white">
                    {children.map((child) => {
                      const childActive = location.pathname === child.path

                      return (
                        <button
                          key={child.path}
                          onClick={() => {
                            navigate(child.path)
                            close()
                          }}
                          className={`
                    w-full
                    text-left
                    h-12
                    px-12
                    border-t
                    text-sm
                    ${childActive ? 'text-[#00A651] font-semibold' : 'text-black'}
                  `}
                        >
                          {child.label}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </nav>
    </div>
  )
}

export default MobileMenu
