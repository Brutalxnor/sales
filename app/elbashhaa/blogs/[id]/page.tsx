import { createClient } from '@/lib/supabase/server'
import BlogForm from '@/components/elbashhaa/BlogForm'
import { notFound, redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditBlogPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: blog, error } = await supabase
    .from('blogs')
    .select('*')
    .eq('id', params.id)
    .single()

  const { data: { session } } = await supabase.auth.getSession()

  if (error || !blog) {
    notFound()
  }
  
  if (!session) {
     redirect('/elbashhaa/login') 
  }

  return <BlogForm initialData={blog} isEditing session={session} />
}
