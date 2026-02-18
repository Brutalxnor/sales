'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Loader2, Upload, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Session } from '@supabase/supabase-js';

interface BlogFormProps {
  initialData?: any // We can type this strictly later
  isEditing?: boolean
  session: Session | null
}

export default function BlogForm({ initialData, isEditing = false, session }: BlogFormProps) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  
  // Hydrate session immediately
  useEffect(() => {
    if (session) {
      const syncSession = async () => {
        const { error } = await supabase.auth.setSession({
          access_token: session.access_token,
          refresh_token: session.refresh_token,
        })
        if (error) console.error('Error syncing session:', error)
      }
      syncSession()
    }
  }, [session, supabase.auth])

  const [formData, setFormData] = useState({
    slug: initialData?.slug || '',
    image: initialData?.image || '',
    author: initialData?.author || '',
    
    // English
    title_en: initialData?.title_en || '',
    description_en: initialData?.description_en || '',
    content_en: initialData?.content_en || '',
    category_en: initialData?.category_en || 'Technology',
    read_time_en: initialData?.read_time_en || '',
    
    // Arabic
    title_ar: initialData?.title_ar || '',
    description_ar: initialData?.description_ar || '',
    content_ar: initialData?.content_ar || '',
    category_ar: initialData?.category_ar || 'التقنية',
    read_time_ar: initialData?.read_time_ar || '',
  })

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.image || null
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // Upload image to Supabase Storage
  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop()?.toLowerCase()
    const fileName = `${crypto.randomUUID()}.${fileExt}`

    const { error } = await supabase.storage
      .from('blogs')
      .upload(`blogs/${fileName}`, file, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) {
      if (error.message.includes('Duplicate')) {
        return uploadImage(file)
      }
      throw error
    }

    const { data } = supabase.storage
      .from('blogs')
      .getPublicUrl(`blogs/${fileName}`)

    return data.publicUrl
  }

  // Handle image selection (file + drag & drop)
  const handleImageSelect = (file: File) => {
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image must be less than 5MB')
      return
    }

    setImageFile(file)

    const reader = new FileReader()
    reader.onloadend = () => {
      setImagePreview(reader.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleImageSelect(file)
  }

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleImageSelect(file)
  }

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault()
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview(null)
    setFormData((prev) => ({ ...prev, image: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Use the session prop passed from server
    if (!session) {
        alert("You are not authenticated! Please log in again or wait a moment.")
        setLoading(false)
        return
    }

    try {
      let finalImageUrl = formData.image

      if (imageFile) {
        setUploading(true)
        finalImageUrl = await uploadImage(imageFile)
        setUploading(false)
      }

      // Update formData with the new image URL before saving
      const submissionData = { 
        ...formData, 
        image: finalImageUrl 
      }

      if (isEditing) {
        const { error } = await supabase
          .from('blogs')
          .update(submissionData)
          .eq('id', initialData.id)
        
        if (error) throw error
      } else {
        const { error } = await supabase
          .from('blogs')
          .insert([submissionData])
        
        if (error) throw error
      }

      router.push('/elbashhaa/blogs')
      router.refresh()
    } catch (error: any) {
      alert('Error saving blog: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  // Generate slug from English title if empty
  const generateSlug = () => {
    if (!formData.slug && formData.title_en) {
      setFormData(prev => ({
        ...prev,
        slug: formData.title_en
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)+/g, '')
      }))
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link 
            href="/elbashhaa/blogs" 
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isEditing ? 'Edit Blog Post' : 'Create New Post'}
            </h1>
            <p className="text-gray-400 text-sm">
              {isEditing ? `Editing: ${initialData.title_en}` : 'Fill in the details below'}
            </p>
          </div>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#009952] to-[#04e77a] text-white rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {loading || uploading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Save size={20} />
          )}
          <span>
            {uploading
              ? "Uploading Image..."
              : isEditing
              ? "Update Post"
              : "Publish Post"}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* English Content */}
          <div className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-[#CBACF9] flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#CBACF9] rounded-full"></span>
              English Content
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Post Title (EN)</label>
                <input
                  type="text"
                  name="title_en"
                  value={formData.title_en}
                  onChange={handleChange}
                  onBlur={generateSlug}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors"
                  placeholder="e.g. 10 UI/UX Design Trends"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Values/Description (EN)</label>
                <textarea
                  name="description_en"
                  value={formData.description_en}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors"
                  placeholder="Short summary for cards..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Full Content (EN)</label>
                <textarea
                  name="content_en"
                  value={formData.content_en}
                  onChange={handleChange}
                  rows={10}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors font-mono text-sm"
                  placeholder="Markdown content supported..."
                />
              </div>
            </div>
          </div>

          {/* Arabic Content */}
          <div className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6" dir="rtl">
            <h2 className="text-lg font-bold text-[#009952] flex items-center gap-2">
              <span className="w-1.5 h-6 bg-[#009952] rounded-full"></span>
              المحتوى العربي
            </h2>
            
             <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">عنوان المقال</label>
                <input
                  type="text"
                  name="title_ar"
                  value={formData.title_ar}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#009952] transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">الوصف المختصر</label>
                <textarea
                  name="description_ar"
                  value={formData.description_ar}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#009952] transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">المحتوى الكامل</label>
                <textarea
                  name="content_ar"
                  value={formData.content_ar}
                  onChange={handleChange}
                  rows={10}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#009952] transition-colors font-mono text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Meta Data */}
        <div className="space-y-6">
          <div className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white mb-4">Post Settings</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Slug (URL)</label>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#CBACF9] transition-colors font-mono"
                  placeholder="ui-ux-trends-2025"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Author</label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors"
                  placeholder="e.g. Sarah Ahmed"
                />
              </div>

               <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Category (EN)</label>
                <select
                  name="category_en"
                  value={formData.category_en}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors"
                >
                  <option value="Technology">Technology</option>
                  <option value="UI/UX Design">UI/UX Design</option>
                  <option value="Business">Business</option>
                  <option value="Market Trends">Market Trends</option>
                </select>
              </div>
               <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Category (AR)</label>
                <select
                  name="category_ar"
                  value={formData.category_ar}
                  onChange={handleChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition-colors font-sans"
                   dir="rtl"
                >
                  <option value="التقنية">التقنية</option>
                  <option value="تصميم UI/UX">تصميم UI/UX</option>
                  <option value="الأعمال">الأعمال</option>
                  <option value="اتجاهات السوق">اتجاهات السوق</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1">Read Time (EN)</label>
                    <input
                      type="text"
                      name="read_time_en"
                      value={formData.read_time_en}
                      onChange={handleChange}
                      className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none border-white/10"
                      placeholder="5 min"
                    />
                 </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1">Read Time (AR)</label>
                    <input
                      type="text"
                      name="read_time_ar"
                      value={formData.read_time_ar}
                      onChange={handleChange}
                      className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none border-white/10 text-right"
                      placeholder="5 دقائق"
                    />
                 </div>
              </div>

               <div>
                 <label className="block text-sm font-medium text-gray-300 mb-1.5">Cover Image</label>
                 
                 {!imagePreview ? (
                  <label
                    htmlFor="image-upload"
                    className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-black/20 hover:bg-black/30 transition"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-8 h-8 mb-3 text-gray-400" />
                      <p className="mb-2 text-sm text-gray-400">
                        <span className="font-semibold">Click to upload</span>
                      </p>
                      <p className="text-xs text-gray-500">
                        PNG, JPG, WebP (max 5MB)
                      </p>
                    </div>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageChange}
                    />
                  </label>
                 ) : (
                  <div className="relative">
                    <div className="relative h-40 rounded-xl overflow-hidden border border-white/10">
                      <Image 
                          src={imagePreview} 
                          alt="Preview" 
                          fill 
                          className="object-cover"
                          unoptimized
                      />
                    </div>
                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute top-2 right-2 p-1.5 bg-red-600 hover:bg-red-700 rounded-lg transition shadow-lg"
                    >
                      <X size={16} className="text-white" />
                    </button>
                  </div>
                 )}

                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="mt-4 w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-[#CBACF9] transition-colors"
                    placeholder="Or paste direct image URL"
                  />
               </div>

            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
