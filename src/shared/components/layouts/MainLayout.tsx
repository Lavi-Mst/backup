import { useState } from 'react'
import clsx from 'clsx'
import MobileMenu from '../sidebar/MobileMenu'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSideBarOpen, setSideBarOpen] = useState(false)

  return (
    <div className="bg-slate-200 min-h-screen">
      <Sidebar
        isSideBarOpen={isSideBarOpen}
        toggleSidebar={() => setSideBarOpen((prev) => !prev)}
      />
      <Header
        OpenSideBarOpen={() => setSideBarOpen((prev) => !prev)}
        toggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      <div
        className={clsx(
          'relative transition-all duration-300 md:ml-[76px] min-h-screen flex flex-col',
        )}
      >
        <MobileMenu isOpen={isMobileMenuOpen} close={() => setIsMobileMenuOpen(false)} />
        <main className="pt-[76px] flex-1 flex flex-col">
          <div className="bg-white overflow-hidden md:rounded-tl-[43px] px-5 flex-1">
            {children}
          </div>
          <footer className="bg-white p-1.5 text-center text-[10px] text-gray-500">
            &copy; {new Date().getFullYear()} Progress Path Systems. All rights reserved.
          </footer>
        </main>
      </div>
    </div>
  )
}
export default MainLayout
