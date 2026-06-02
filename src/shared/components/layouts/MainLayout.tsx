import { useState } from 'react'
import clsx from 'clsx'
import MobileMenu from '../sidebar/MobileMenu'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSideBarOpen, setSideBarOpen] = useState(false)
  return (
    <div className="bg-slate-200 h-screen overflow-hidden">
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
          'md:ml-[76px] h-screen flex flex-col transition-all duration-300',
        )}
      >
        <MobileMenu isOpen={isMobileMenuOpen} close={() => setIsMobileMenuOpen(false)} />

        {/* Main Content */}
        <main className="pt-[72px] flex-1 overflow-hidden">
          <div className="bg-white h-full md:rounded-tl-[43px] overflow-hidden flex flex-col">
            {/* Scroll Area */}
            <div className="flex-1 overflow-y-auto md:px-5">
              <div className="min-h-full flex flex-col">
                <div className="flex-1">{children}</div>

                {/* Footer */}
                <footer className="hidden lg:block border-t border-gray-100 py-2 text-center text-[10px] text-gray-500 mt-auto">
                  &copy; {new Date().getFullYear()} Progress Path Systems. All rights
                  reserved.
                </footer>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout
