import clsx from 'clsx'
import { sidebarItems } from './sidebar.config'
import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { usePermission } from '@/shared/hooks/usePermission'
import type { ModuleType } from '@/shared/constants/permissions'

const Sidebar = () => {
  const [hovered, setHovered] = useState<string | null>(null)

  const navigate = useNavigate()
  const location = useLocation()

  const { hasModuleAccess } = usePermission()

  const filteredItems = sidebarItems?.filter((item) =>
    hasModuleAccess(item?.permissions as ModuleType),
  )

  return (
    <aside className="hidden md:flex fixed left-0 top-0  bg-slate-300  min-h-screen w-[76px] flex-col   z-40">
      {/* Menu */}
      <nav className="mt-[90px] flex flex-col items-center gap-4">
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
                'flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200',
                {
                  'bg-primary': isActive,
                  'hover:bg-[#F1F5F9]': !isActive,
                },
              )}
            >
              <Icon
                width={18}
                height={18}
                fill={
                  isActive
                    ? '#FFFFFF'
                    : isHovered
                      ? '#16A34A'
                      : '#6B7280'
                }
              />
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar