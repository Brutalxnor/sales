import BlogForm from '@/components/elbashhaa/BlogForm'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function NewBlogPage() {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/elbashhaa/login')
  }

  return <BlogForm session={session} />
}
