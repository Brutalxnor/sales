import ProjectForm from '@/components/elbashhaa/ProjectForm'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function NewProjectPage() {
  const supabase = createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/elbashhaa/login')
  }

  return <ProjectForm session={session} />
}
