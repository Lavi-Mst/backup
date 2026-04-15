import { Home, User, Settings } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  close: () => void
}

const menuItems = [
  { name: 'Dashboard', icon: Home },
  { name: 'Users', icon: User },
  { name: 'Settings', icon: Settings },
]

const MobileMenu = ({ isOpen, close }: MobileMenuProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed top-[60px] left-0 w-full bg-white shadow-md z-50 md:hidden">
      <nav className="p-4 space-y-3">
        {menuItems.map((item, i) => {
          const Icon = item.icon

          return (
            <div
              key={i}
              onClick={close}
              className="flex items-center gap-3 p-2 rounded-md hover:bg-gray-100"
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </div>
          )
        })}
      </nav>
    </div>
  )
}

export default MobileMenu
