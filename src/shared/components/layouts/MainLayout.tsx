import { useState } from 'react'
import clsx from 'clsx'
import MobileMenu from '../sidebar/MobileMenu'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSideBarOpen, setSideBarOpen] = useState(false)

  return (
    <div className="bg-slate-200 ">
      <Sidebar
        isSideBarOpen={isSideBarOpen}
        toggleSidebar={() =>
          setSideBarOpen((prev) => !prev)
        }
      />
      <Header
        OpenSideBarOpen={() =>
          setSideBarOpen((prev) => !prev)
        }
        toggleMobileMenu={() =>
          setIsMobileMenuOpen((prev) => !prev)
        }
      />

      <div
        className={clsx(
          'relative transition-all duration-300 md:ml-[76px]',
        )}
      >
        <MobileMenu
          isOpen={isMobileMenuOpen}
          close={() => setIsMobileMenuOpen(false)}
        />
        <main className="pt-[76px]">
          <div className="bg-white overflow-hidden rounded-tl-[43px] px-5">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
export default MainLayout