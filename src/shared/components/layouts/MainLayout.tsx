import clsx from 'clsx'
import MobileMenu from '../sidebar/MobileMenu'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'
import { useOpen } from '@/shared/hooks/useOpen'

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const {
    isOpen: isMobileMenuOpen,
    toggle: toggleMobileMenu,
    closeModal: closeMobileMenu,
  } = useOpen()
  const {
    isOpen: isSidebarOpen,
    toggle: toggleSidebar,
    openModal: openSidebar,
    closeModal: closeSidebar,
  } = useOpen()

  return (
    <div className="bg-[#F7F7F7] h-screen overflow-hidden">
      <Sidebar
        isSideBarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        closeSidebar={closeSidebar}
      />

      <Header openSidebar={openSidebar} toggleMobileMenu={toggleMobileMenu} />

      <div
        className={clsx(
          'md:ml-[76px] h-screen flex flex-col transition-all duration-300',
        )}
      >
        <MobileMenu isOpen={isMobileMenuOpen} close={closeMobileMenu} />

        {/* Main Content */}
        <main className="pt-[72px] flex-1 overflow-hidden">
          <div className="bg-white h-full md:rounded-tl-[43px] overflow-hidden flex flex-col">
            {/* Scroll Area */}
            <div className="flex-1 overflow-y-auto px-3 md:px-5">
              <div className="min-h-full flex flex-col">
                <div className="flex-1">{children}</div>

                {/* Footer */}
                <footer className="py-2 text-center text-[10px] text-gray-500 mt-auto">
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
