import Link from 'next/link'
import { FileText, Briefcase, Plus } from 'lucide-react'

export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Welcome back to your admin control panel.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Blogs Card */}
        <div className="bg-[#112935] border border-white/10 rounded-2xl p-6 hover:border-[#CBACF9]/50 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-[#CBACF9]/10 rounded-xl text-[#CBACF9]">
              <FileText size={24} />
            </div>
            <Link 
              href="/elbashhaa/blogs/new" 
              className="p-2 bg-white/5 rounded-lg hover:bg-[#CBACF9] hover:text-[#000319] transition-all"
            >
              <Plus size={20} />
            </Link>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Blogs</h3>
          <p className="text-gray-400 text-sm mb-4">Manage article content</p>
          <Link 
            href="/elbashhaa/blogs" 
            className="text-[#CBACF9] text-sm font-medium hover:underline flex items-center gap-1"
          >
            View All Blogs &rarr;
          </Link>
        </div>

        {/* Projects Card */}
        <div className="bg-[#112935] border border-white/10 rounded-2xl p-6 hover:border-[#CBACF9]/50 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
              <Briefcase size={24} />
            </div>
            <Link 
              href="/elbashhaa/projects/new" 
              className="p-2 bg-white/5 rounded-lg hover:bg-purple-400 hover:text-[#000319] transition-all"
            >
              <Plus size={20} />
            </Link>
          </div>
          <h3 className="text-xl font-bold text-white mb-1">Projects</h3>
          <p className="text-gray-400 text-sm mb-4">Manage portfolio projects</p>
          <Link 
            href="/elbashhaa/projects" 
            className="text-purple-400 text-sm font-medium hover:underline flex items-center gap-1"
          >
            View All Projects &rarr;
          </Link>
        </div>

      </div>
    </div>
  )
}
