import { ppsLogo } from '@/assets'
import LogoutIcon from '@/assets/svgComponents/LogoutSvg'
import SettingsIcon from '@/assets/svgComponents/SettingSvg'
import UserProfileIcon from '@/assets/svgComponents/UserProfileSvg'
import { clearAuthState } from '@/modules/auth/features/auth.slice'
import { useAppDispatch, useAppSelector } from '@/shared/hooks/hook'
import { useOpen } from '@/shared/hooks/useOpen'
import { showToast } from '@/shared/services/toast.service'
import Button from '@/shared/ui/button/Button'
import Loader from '@/shared/ui/loader/Loader'
import ChangePasswordModal from '@/shared/ui/modal/ChangePasswordModal'
import ConfirmationModal from '@/shared/ui/modal/ConfirmationModal'
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface HeaderProps {
  isSidebarOpen: boolean
  toggleSidebar: () => void
  toggleMobileMenu: () => void
}

const Header = ({ isSidebarOpen, toggleSidebar, toggleMobileMenu }: HeaderProps) => {
  const [hovered, setHovered] = useState<string | null>(null)
  const { isOpen, toggle, closeModal } = useOpen()
  const dropdownRef = useRef<HTMLDivElement | null>(null)
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const dispatch = useAppDispatch()
  const { loading, data } = useAppSelector((state) => state.auth) || {}
  const user = data?.user
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ')

  const initials = fullName
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const {
    isOpen: isConfirmationModalOpen,
    openModal: openConfirmationModal,
    closeModal: closeConfirmationModal,
  } = useOpen()

  const {
    isOpen: isChangePasswordModalOpen,
    openModal: openChangePasswordModal,
    closeModal: closeChangePasswordModal,
  } = useOpen()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        closeModal()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [closeModal])

  const dropdownItems = [
    {
      label: 'View Profile',
      key: 'viewProfile',
      onClick: () => {
        alert('View Profile clicked')
      },
      icon: UserProfileIcon,
      permission: true,
    },
    {
      label: 'Change Password',
      key: 'changePassword',
      onClick: () => {
        closeModal()
        openChangePasswordModal()
      },
      icon: SettingsIcon,
      permission: true,
    },
    {
      label: 'Logout',
      key: 'logout',
      onClick: () => {
        openConfirmationModal()
      },
      icon: LogoutIcon,
      permission: true,
    },
  ].filter((item) => item.permission)

  const handleLogout = () => {
    dispatch(clearAuthState())
    closeConfirmationModal()
    setTimeout(() => {
      showToast('Logged out successfully', 'success')
    }, 1000)
  }

  return (
    <header className="h-[72px] w-full bg-white border-b flex items-center justify-between px-4">
      {/* LEFT */}
      <div className="flex items-center relative">
        {/* Desktop Collapse */}
        <Button
          onClick={toggleSidebar}
          iconOnly
          className="hidden md:flex absolute left-0"
          icon={
            <div
              className={`w-7 h-7 flex items-center justify-center border border-gray-300 rounded-full bg-white  z-50 ${isSidebarOpen ? 'ml-[-78px]' : 'ml-[-76px]'}`}
            >
              {isSidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
            </div>
          }
        />

        {/* Mobile Menu Button */}

        <Button
          iconOnly
          onClick={(e) => {
            e.stopPropagation()
            toggleMobileMenu()
          }}
          className="md:hidden p-0 hover:bg-gray-100 rounded-md w-0"
          icon={<Menu size={24} />}
          size="sm"
        />
        {/* LOGO Mobile view */}
        <img src={ppsLogo} className="w-[123px] h-[30px] md:hidden ml-3" />

        <span className="hidden md:flex text-sm text-black ml-3 font-semibold ">
          Hello, {fullName}
        </span>
      </div>

      {/* RIGHT */}
      <div ref={wrapperRef} className="relative flex items-center gap-3">
        <button onClick={toggle} className="flex items-center gap-3">
          {user?.image ? (
            <img
              src={user?.image}
              alt={fullName}
              className="w-8 h-8 rounded-[8px] object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-[8px] bg-primary text-white text-xs font-semibold flex items-center justify-center">
              {initials}
            </div>
          )}
        </button>
        {/* <div className="hidden sm:flex flex-col items-start leading-tight">
          <p className="text-sm font-medium p-0 m-0">{user.name}</p>
          <p className="text-xs text-gray-500 p-0 m-0">{user.email}</p>
        </div> */}

        {/* Dropdown */}
        {isOpen && (
          <div
            ref={dropdownRef}
            className="absolute right-0 top-[53px]  rounded-[16px] border border-gray-200 bg-white shadow-lg p-[10px] z-50"
          >
            {dropdownItems?.map((item) => {
              const Icon = item.icon
              const isHovered = hovered === item.key
              return (
                <div
                  key={item.key}
                  onMouseEnter={() => setHovered(item.key)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {item.key === 'logout' && (
                    <div className="my-2 border-t border-gray-200" />
                  )}
                  <Button
                    buttonText={item.label}
                    icon={
                      item.key === 'logout' ? (
                        <Icon width={14} height={14} />
                      ) : (
                        <Icon
                          width={14}
                          height={14}
                          fill={isHovered ? '#16A34A' : '#101010'}
                        />
                      )
                    }
                    btnStyle="Nav"
                    onClick={item.onClick}
                    fullWidth
                    className={
                      item.key === 'logout' ? 'text-red-500 hover:text-red-500' : ''
                    }
                  />
                </div>
              )
            })}
          </div>
        )}
      </div>
      <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        closeModal={closeConfirmationModal}
        onConfirm={handleLogout}
        text="Are you sure you want to logout?"
        title="Logout"
        showCloseIcon={true}
        confirmText="Yes"
        cancelText="No"
      />
      <ChangePasswordModal
        title="Change Password"
        isOpen={isChangePasswordModalOpen}
        closeModal={closeChangePasswordModal}
      />
      {loading && <Loader />}
    </header>
  )
}

export default Header
