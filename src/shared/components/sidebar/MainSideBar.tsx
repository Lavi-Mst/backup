import clsx from 'clsx'
import { sidebarItems } from './sidebar.config'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { usePermission } from '@/shared/hooks/usePermission'
import type { ModuleType } from '@/shared/constants/permissions'
import { ChevronLeft } from 'lucide-react'
import Button from '@/shared/ui/button/Button'


interface HeaderProps {

  OpenSideBarOpen: () => void
}

const MainSidebar = ({OpenSideBarOpen }: HeaderProps) => {
  const [hovered, setHovered] = useState<string | null>(null)

  const navigate = useNavigate()
  const location = useLocation()

  const { hasModuleAccess } = usePermission()

  const filteredItems = sidebarItems?.filter((item) =>
    hasModuleAccess(item?.permissions as ModuleType),
  )

  return (
    <aside className="hidden md:flex fixed left-0 top-0 z-50 h-screen w-[340px]  ">
      <div className="flex h-full w-full flex-col rounded-r-[28px] bg-white p-5 shadow-lg">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[20px] font-semibold text-[#1E1E1E]">
            Modules
          </h2>
          <Button  onClick={(e) => {
            e.stopPropagation()
            OpenSideBarOpen()
          }} className="flex items-center justify-center"><ChevronLeft size={22} /></Button>

          
        </div>

        {/* Menu Grid */}
        <nav className="grid grid-cols-2 gap-4 overflow-y-auto pr-1">
          {filteredItems?.map((item) => {
            const Icon = item.icon

            const isHovered = hovered === item.key

            const isActive =
              location.pathname === item.path ||
              location.pathname.startsWith(item.path)

            return (
              <button
                key={item.key}
                onClick={() => navigate(item.path)}
                onMouseEnter={() => setHovered(item.key)}
                onMouseLeave={() => setHovered(null)}
                className={clsx(
                  'flex h-[62px] flex-col items-start justify-center rounded-2xl px-4 transition-all duration-200',
                  {
                    'bg-[#00A651] text-white shadow-md': isActive,
                    'bg-[#F3F3F3] hover:bg-[#EBEBEB]':
                      !isActive,
                  },
                )}
              >
                {/* Icon Circle */}
                <div
                  className={clsx(
                    'mb-2 flex h-7 w-7 items-center justify-center rounded-full',
                    {
                      'bg-white': isActive,
                      'bg-white': !isActive,
                    },
                  )}
                >
                  <Icon
                    width={14}
                    height={14}
                    fill={
                      isActive
                        ? '#00A651'
                        : isHovered
                          ? '#00A651'
                          : '#00A651'
                    }
                  />
                </div>

                {/* Label */}
                <span
                  className={clsx(
                    'text-left text-[13px] font-medium',
                    {
                      'text-white': isActive,
                      'text-[#222222]': !isActive,
                    },
                  )}
                >
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}

export default MainSidebar