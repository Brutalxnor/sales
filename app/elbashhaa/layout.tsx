'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  FileText, 
  Briefcase, 
  LogOut, 
  Menu, 
  X,
  Settings
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  // Skip layout for login page
  if (pathname === '/elbashhaa/login') {
    return <>{children}</>
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    router.push('/elbashhaa/login')
    router.refresh()
  }

  const navItems = [
    { name: 'Overview', href: '/elbashhaa', icon: LayoutDashboard },
    { name: 'Blogs', href: '/elbashhaa/blogs', icon: FileText },
    { name: 'Projects', href: '/elbashhaa/projects', icon: Briefcase },
  ]

  return (
    <div className="min-h-screen bg-[#000319] text-white flex relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 w-full h-full -z-10 bg-[#000319] bg-grid-white/[0.03] pointer-events-none"></div>

      {/* Sidebar - Desktop */}
      <aside 
        className={`hidden md:flex flex-col border-r border-white/10 bg-[#000319]/80 backdrop-blur-sm fixed inset-y-0 left-0 z-50 transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-white/10">
          {isSidebarOpen ? (
            <span className="font-bold text-xl bg-gradient-to-r from-purple-400 to-[#CBACF9] bg-clip-text text-transparent">
              Prime Admin
            </span>
          ) : (
            <span className="font-bold text-xl text-[#CBACF9]">P</span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
            className="p-1.5 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/elbashhaa' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-gradient-to-r from-[#CBACF9]/20 to-purple-500/20 text-[#CBACF9] border border-[#CBACF9]/20' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                } ${!isSidebarOpen && 'justify-center'}`}
              >
                <item.icon size={22} className={isActive ? 'text-[#CBACF9]' : ''} />
                {isSidebarOpen && <span className="font-medium">{item.name}</span>}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
           <button
            onClick={handleSignOut}
            className={`flex items-center gap-3 px-3 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 w-full transition-all ${
              !isSidebarOpen && 'justify-center'
            }`}
          >
            <LogOut size={22} />
            {isSidebarOpen && <span className="font-medium">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'md:ml-64' : 'md:ml-20'
        }`}
      >
        <div className="p-8">
            {children}
        </div>
      </main>
    </div>
  )
}
