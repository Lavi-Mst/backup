import clsx from 'clsx'
import { ppsIcon, ppsLogo } from '@/assets'
import { sidebarItems } from './sidebar.config'
import Button from '@/shared/ui/button/Button'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { usePermission } from '@/shared/hooks/usePermission'
import type { ModuleType } from '@/shared/constants/permissions'

interface SidebarProps {
  isOpen: boolean
}

const Sidebar = ({ isOpen }: SidebarProps) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { hasModuleAccess } = usePermission()

  const filteredItems = sidebarItems?.filter((item) =>
    hasModuleAccess(item?.permissions as ModuleType),
  )
  return (
    <aside
      className={clsx(
        'hidden md:flex flex-col fixed top-0 left-0 h-full bg-white border-r transition-all duration-300 p-[19.5px]',
        {
          'w-[198px]': isOpen,
          'w-[76px]': !isOpen,
        },
      )}
    >
      {/* Logo */}
      <div className=" flex items-center justify-center  font-semibold">
        {isOpen ? (
          <img src={ppsLogo} className="w-[154px] h-[37px]" />
        ) : (
          <img src={ppsIcon} />
        )}
      </div>

      {/* Menu */}
      <nav className="space-y-2 mt-[35px]">
        {filteredItems?.map((item) => {
          const Icon = item.icon
          const isHovered = hovered === item.key
          const isActive =
            location.pathname === item.path || location.pathname.startsWith(item.path)

          const iconColor = isActive ? '#FFFFFF' : isHovered ? '#16A34A' : '#101010'

          return (
            <div
              key={item.key}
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
                iconOnly={!isOpen}
                key={item.key}
                buttonText={item.label}
                onClick={() => navigate(item.path)}
                fullWidth
                size="sm"
                isActive={isActive}
                btnStyle="Nav"
                classNameIconOnly="ml-[-6px]"
              />
            </div>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
