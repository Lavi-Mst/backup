import { useState } from 'react'
import clsx from 'clsx'
import Sidebar from '../sidebar/Sidebar'
import MobileMenu from '../sidebar/MobileMenu'
import Header from '../header/Header'

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div>
      <Sidebar isOpen={isSidebarOpen} />

      <div
        className={clsx('min-h-screen flex flex-col transition-all duration-300', {
          'md:ml-[198px]': isSidebarOpen,
          'md:ml-[76px]': !isSidebarOpen,
        })}
      >
        {/* Header */}
        <div
          className={clsx('fixed top-0 right-0 z-40 transition-all duration-300', {
            'md:left-[198px]': isSidebarOpen,
            'md:left-[76px]': !isSidebarOpen,
            'left-0': true,
          })}
        >
          <Header
            isSidebarOpen={isSidebarOpen}
            toggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
            toggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
          />
        </div>

        {/* Mobile Menu */}
        <MobileMenu isOpen={isMobileMenuOpen} close={() => setIsMobileMenuOpen(false)} />

        {/* Main Content */}
        <main className="flex-1 p-5 pt-[72px]">{children}</main>

        {/* Footer */}
        <footer className="p-1.5 text-center text-[10px] text-gray-500">
          &copy; {new Date().getFullYear()} Progress Path Systems. All rights reserved.
        </footer>
      </div>
    </div>
  )
}

export default MainLayout
