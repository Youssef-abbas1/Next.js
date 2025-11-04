import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export default function NavLogin() {
        const pathName=usePathname()
        const linkLogin = [
            { path: "/", name: "Home" },
            { path: "/products", name: "Products" },
            { path: "/contact", name: "Contact" },
            
        ]
  return (
    <div>
          <nav className="w-full bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50">
                      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
      
                          <a href="#" className="flex items-center space-x-2">
                              <div className="h-9 w-9 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-400 flex items-center justify-center shadow">
                                  <span className="text-white font-bold text-lg">Y</span>
                              </div>
                              <span className="text-xl font-semibold text-gray-800">YourClinic</span>
                          </a>
      
                          <ul className=" flex items-center space-x-8 text-gray-700 font-medium">
                              {linkLogin.map((link)=>(
                              <li key={link.path}>
                                  <Link href={link.path} className={pathName===link.path ? "text-blue-500":""}>{link.name}</Link>
                              </li>
                              ))
                           
                             }
      
                          </ul>
      
      
                      </div>
      
                  </nav>
      
    </div>
  )
}
