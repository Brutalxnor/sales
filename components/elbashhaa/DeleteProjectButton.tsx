'use client'

import { Trash2 } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function DeleteProjectButton({ id }: { id: number }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project?')) return

    setLoading(true)
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id)
      if (error) throw error
      router.refresh()
    } catch (error: any) {
      alert('Error deleting: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className={`p-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors ${loading ? 'opacity-50' : ''}`}
    >
      <Trash2 size={18} />
    </button>
  )
}
