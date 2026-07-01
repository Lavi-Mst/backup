import clsx from 'clsx'
import { sidebarItems, type SidebarChildItem, type SidebarItem } from './sidebar.config'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { usePermission } from '@/shared/hooks/usePermission'
import { backArrow } from '@/assets'
interface SidebarProps {
  isSideBarOpen: boolean
  toggleSidebar: () => void
  closeSidebar: () => void
}
const Sidebar = ({ isSideBarOpen, toggleSidebar, closeSidebar }: SidebarProps) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const sidebarRef = useRef<HTMLDivElement>(null)
  const { hasModuleAccess } = usePermission()
  const filteredItems = sidebarItems.filter((item) => {
    const parentAccess = item.permissions ? hasModuleAccess(item.permissions) : false
    const childAccess = item.children?.some((child) => hasModuleAccess(child.permissions))
    return parentAccess || childAccess
  })

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        setHovered(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const isItemActive = (item: SidebarItem) => {
    if (item.children?.length) {
      return item.children.some((child) => location.pathname.startsWith(child.path))
    }

    return location.pathname.startsWith(item.path || '')
  }

  return (
    <>
      {isSideBarOpen && (
        <div onClick={toggleSidebar} className="fixed inset-0 z-40 bg-black/30" />
      )}
      <aside
        ref={sidebarRef}
        className="hidden md:block absolute left-0 top-0  h-screen w-[76px] "
      >
        <nav className="mt-[100px] flex flex-col items-center gap-4">
          {filteredItems?.map((item) => {
            const Icon = item.icon
            const isHovered = hovered === item.key
            const isActive =
              (item.children?.length ?? 0) > 0
                ? item.children!.some((child) => location.pathname.startsWith(child.path))
                : location.pathname === item.path ||
                  location.pathname.startsWith(item.path || '')

            return (
              <div
                key={item.key}
                className="relative flex items-center"
                onMouseEnter={() => setHovered(item.key)}
                onClick={() =>
                  setHovered((prev) => (prev === item.key ? null : item.key))
                }
              >
                <button
                  onClick={() => navigate(item.path || '')}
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
                    fill={isActive ? '#FFFFFF' : isHovered ? '#16A34A' : '#6B7280'}
                  />
                </button>
                {isHovered &&
                  ((item.children?.length ?? 0) > 0 ? (
                    <div className="absolute left-12 top-1/2 z-10 ">
                      <div className="w-[166px] overflow-hidden rounded-3xl border bg-[#F8F8F8]  ">
                        <div className="flex items-center justify-center  bg-slate-200  gap-2 border-b  p-3">
                          {item.label}
                        </div>

                        <div className="flex flex-col gap-1 p-2">
                          {item
                            ?.children!.filter((child) =>
                              hasModuleAccess(child.permissions),
                            )
                            .map((child: SidebarChildItem, index: number) => {
                              const isChildActive = location.pathname === child.path

                              return (
                                <button
                                  key={index}
                                  onClick={() => navigate(child.path)}
                                  className={clsx(
                                    'w-full rounded-full p-3 text-left text-xs font-medium transition-all duration-200',
                                    {
                                      'border border-primary bg-white text-primary shadow-sm':
                                        isChildActive,

                                      'text-[#111827] hover:bg-white hover:shadow-sm':
                                        !isChildActive,
                                    },
                                  )}
                                >
                                  {child.label}
                                </button>
                              )
                            })}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      className="absolute left-14 top-1/2 -translate-y-1/2 z-50 capitalize w-44 rounded-3xl border bg-white p-4 shadow-lg cursor-pointer"
                      onClick={() => navigate(item?.path || '')}
                    >
                      {hovered}
                    </div>
                  ))}
              </div>
            )
          })}
        </nav>

        {/* toggle side bar */}
        <div
          className={clsx(
            'absolute left-0 top-0 h-screen z-50 w-[485px] transform transition-all duration-300',
            {
              'translate-x-0 opacity-100': isSideBarOpen,
              '-translate-x-full opacity-0': !isSideBarOpen,
            },
          )}
        >
          <div className="flex h-full w-full flex-col rounded-r-[28px] bg-white p-5 shadow-2xl">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-3xl ">Modules</h2>

              <button onClick={toggleSidebar}>
                <img src={backArrow} />
              </button>
            </div>

            {/* Grid Menu */}
            <nav className="grid grid-cols-2 gap-4 overflow-y-auto pr-1">
              {filteredItems?.map((item) => {
                const Icon = item.icon
                const isActive = isItemActive(item)

                return (
                  <button
                    key={item.key}
                    onClick={() => {
                      if (item.children?.length) {
                        setHovered(item.key)
                        toggleSidebar()
                        return
                      }

                      navigate(item.path || '')
                      closeSidebar()
                    }}
                    className={clsx(
                      'flex h-[90px] flex-col items-start justify-center rounded-2xl px-4 transition-all duration-200',
                      {
                        'bg-[#00A651] text-white': isActive,
                        'bg-[#F3F3F3] hover:bg-[#EBEBEB]': !isActive,
                      },
                    )}
                  >
                    <div className="mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-white">
                      <Icon width={14} height={14} fill="#00A651" />
                    </div>

                    <span
                      className={clsx('text-left text-[13px] font-medium', {
                        'text-white': isActive,
                        'text-[#222222]': !isActive,
                      })}
                    >
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
