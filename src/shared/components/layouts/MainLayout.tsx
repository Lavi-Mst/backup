import { useState } from 'react'

import MobileMenu from '../sidebar/MobileMenu'
import Sidebar from '../sidebar/Sidebar'
import Header from '../header/Header'


const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className=" bg-slate-300 ">
      <Sidebar />
      <Header toggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}/>
      <div className="md:ml-[76px]">
        <MobileMenu
          isOpen={isMobileMenuOpen}
          close={() => setIsMobileMenuOpen(false)}
        />

        {/* Page Content */}
         <main className="pt-[76px]">
          <div className=" bg-white overflow-hidden rounded-tl-[43px] px-5  ">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}

export default MainLayout