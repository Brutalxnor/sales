import { createClient } from '@/lib/supabase/server'
import ProjectForm from '@/components/elbashhaa/ProjectForm'
import { notFound, redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', params.id)
    .single()

  const { data: { session } } = await supabase.auth.getSession()

  if (error || !project) {
    notFound()
  }

  if (!session) {
     redirect('/elbashhaa/login') 
  }

  return <ProjectForm initialData={project} isEditing session={session} />
}
