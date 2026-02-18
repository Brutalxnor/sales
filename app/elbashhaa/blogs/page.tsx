import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { Plus, Pencil, Trash2, Globe } from 'lucide-react'
import Image from 'next/image'
import DeleteBlogButton from '@/components/elbashhaa/DeleteBlogButton'

export const dynamic = 'force-dynamic'

export default async function BlogsAdminPage() {
  const supabase = createClient()
  const { data: blogs } = await supabase.from('blogs').select('*').order('created_at', { ascending: false })

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Blogs Management</h1>
          <p className="text-gray-400">Create, edit, and manage your blog posts</p>
        </div>
        <Link 
          href="/elbashhaa/blogs/new" 
          className="bg-gradient-to-r from-purple-500 to-[#CBACF9] text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Plus size={20} />
          <span>New Post</span>
        </Link>
      </div>

      <div className="bg-[#112935] border border-white/10 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Post Info</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Category</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">Author</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {blogs?.map((blog) => (
                <tr key={blog.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                         {blog.image ? (
                            <Image 
                              src={blog.image} 
                              alt={blog.title_en} 
                              fill 
                              className="object-cover"
                            />
                         ) : (
                           <div className="w-full h-full bg-gray-700 animate-pulse" />
                         )}
                      </div>
                      <div>
                        <h3 className="text-white font-medium line-clamp-1">{blog.title_en}</h3>
                        <p className="text-gray-500 text-sm mt-0.5">{blog.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#009952]/10 text-[#009952] border border-[#009952]/20">
                      {blog.category_en}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300 text-sm">
                    {blog.author}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                       <Link 
                        href={`/blog/${blog.slug}`} 
                        target="_blank"
                        className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                        title="View Live"
                      >
                        <Globe size={18} />
                      </Link>
                      <Link 
                        href={`/elbashhaa/blogs/${blog.id}`} 
                        className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors"
                      >
                        <Pencil size={18} />
                      </Link>
                      <DeleteBlogButton id={blog.id} />
                    </div>
                  </td>
                </tr>
              ))}
              
              {(!blogs || blogs.length === 0) && (
                <tr>
                   <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                      No blog posts found. Create your first one!
                   </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
