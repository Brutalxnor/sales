"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Loader2, Upload, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Session } from "@supabase/supabase-js";

interface ProjectFormProps {
  initialData?: any;
  isEditing?: boolean;
  session: Session | null;
}

export default function ProjectForm({
  initialData,
  isEditing = false,
  session,
}: ProjectFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Hydrate session immediately
  useEffect(() => {
    if (session) {
      const syncSession = async () => {
        const { error } = await supabase.auth.setSession({
          access_token: session.access_token,
          refresh_token: session.refresh_token,
        });
        if (error) console.error("Error syncing session:", error);
      };
      syncSession();
    }
  }, [session, supabase.auth]);

  const [formData, setFormData] = useState({
    image: initialData?.image || "",
    link: initialData?.link || "",
    skills: initialData?.skills || "",
    icon_lists: initialData?.icon_lists
      ? Array.isArray(initialData.icon_lists)
        ? initialData.icon_lists.join(", ")
        : initialData.icon_lists
      : "",
    title_en: initialData?.title_en || "",
    description_en: initialData?.description_en || "",
    category_en: Array.isArray(initialData?.category_en)
      ? initialData.category_en
      : initialData?.category_en
      ? [initialData.category_en]
      : [],
    title_ar: initialData?.title_ar || "",
    description_ar: initialData?.description_ar || "",
    category_ar: Array.isArray(initialData?.category_ar)
      ? initialData.category_ar
      : initialData?.category_ar
      ? [initialData.category_ar]
      : [],
    display_order: initialData?.display_order || 0,
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(
    initialData?.image || null
  );

  const OPTIONS_EN = ["Web", "Mobile", "Game", "AI/ML"];
  const OPTIONS_AR = ["ويب", "موبايل", "ألعاب", "ذكاء اصطناعي"];

  const handleCategoryChange = (
    lang: "en" | "ar",
    value: string
  ) => {
    const key = lang === "en" ? "category_en" : "category_ar";
    setFormData((prev: any) => {
      const current = prev[key] as string[];
      if (current.includes(value)) {
        return { ...prev, [key]: current.filter((c) => c !== value) };
      } else {
        return { ...prev, [key]: [...current, value] };
      }
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Upload image to Supabase Storage
  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop()?.toLowerCase();
    const fileName = `${crypto.randomUUID()}.${fileExt}`;

    const { error } = await supabase.storage
      .from("Project_image")
      .upload(`projects/${fileName}`, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      if (error.message.includes("Duplicate")) {
        return uploadImage(file);
      }
      throw error;
    }

    const { data } = supabase.storage
      .from("Project_image")
      .getPublicUrl(`projects/${fileName}`);

    return data.publicUrl;
  };

  // Handle image selection (file + drag & drop)
  const handleImageSelect = (file: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be less than 5MB");
      return;
    }

    setImageFile(file);

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageSelect(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleImageSelect(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, image: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!session) {
      alert("You are not authenticated! Please log in again or wait a moment.");
      return;
    }

    if (!formData.title_en.trim() || !formData.title_ar.trim()) {
      alert("Project title is required in both English and Arabic");
      return;
    }

    setLoading(true);

    try {
      let finalImageUrl = formData.image;

      if (imageFile) {
        setUploading(true);
        finalImageUrl = await uploadImage(imageFile);
        setUploading(false);
      }

      const submissionData = {
        image: finalImageUrl || null,
        link: formData.link || null,
        skills: formData.skills || null,
        icon_lists: formData.icon_lists
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean),
        title_en: formData.title_en.trim(),
        description_en: formData.description_en.trim(),
        category_en: formData.category_en,
        title_ar: formData.title_ar.trim(),
        description_ar: formData.description_ar.trim(),
        category_ar: formData.category_ar,
        display_order: parseInt(formData.display_order.toString()) || 0,
      };

      let error;

      if (isEditing) {
        ({ error } = await supabase
          .from("projects")
          .update(submissionData)
          .eq("id", initialData.id));
      } else {
        ({ error } = await supabase.from("projects").insert([submissionData]));
      }

      if (error) throw error;

      router.push("/elbashhaa/projects");
      router.refresh();
    } catch (error: any) {
      console.error("Error saving project:", error);
      alert("Error saving project: " + error.message);
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/elbashhaa/projects"
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-400" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isEditing ? "Edit Project" : "Create New Project"}
            </h1>
            <p className="text-gray-400 text-sm">
              {isEditing
                ? initialData?.title_en
                : "Add a new project to your portfolio"}
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || uploading}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#CBACF9] to-purple-500 text-white rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition shadow-lg"
        >
          {loading || uploading ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <Save size={20} />
          )}
          {uploading
            ? "Uploading Image..."
            : isEditing
            ? "Update Project"
            : "Publish Project"}
        </button>
      </div>

      {/* English & Arabic Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* English */}
        <div className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6">
          <h2 className="text-lg font-bold text-[#CBACF9] flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#CBACF9] rounded-full"></span>
            English Details
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Project Title (EN) *
            </label>
            <input
              type="text"
              name="title_en"
              value={formData.title_en}
              onChange={handleChange}
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition"
              placeholder="e.g. Modern Portfolio Website"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Description (EN)
            </label>
            <textarea
              name="description_en"
              value={formData.description_en}
              onChange={handleChange}
              rows={5}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9] transition resize-none"
              placeholder="Describe your project in detail..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Categories (EN)
            </label>
            <div className="flex flex-wrap gap-2">
              {OPTIONS_EN.map((option) => {
                const isSelected = formData.category_en.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleCategoryChange("en", option)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition border ${
                      isSelected
                        ? "bg-[#CBACF9] text-[#112935] border-[#CBACF9] font-medium"
                        : "bg-black/20 text-gray-400 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            {formData.category_en.length === 0 && (
              <p className="text-xs text-red-400 mt-1">Please select at least one category</p>
            )}
          </div>
        </div>

        {/* Arabic */}
        <div
          className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6"
          dir="rtl"
        >
          <h2 className="text-lg font-bold text-[#009952] flex items-center gap-2">
            <span className="w-1.5 h-6 bg-[#009952] rounded-full"></span>
            Arabic Details
          </h2>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Project Title *
            </label>
            <input
              type="text"
              name="title_ar"
              value={formData.title_ar}
              onChange={handleChange}
              required
              dir="rtl"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#009952] transition text-right"
              placeholder="مثال: موقع بورتفوليو حديث"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Description
            </label>
            <textarea
              name="description_ar"
              value={formData.description_ar}
              onChange={handleChange}
              rows={5}
              dir="rtl"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#009952] transition resize-none text-right"
              placeholder="صف مشروعك بالتفصيل..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              الفئات
            </label>
            <div className="flex flex-wrap gap-2">
              {OPTIONS_AR.map((option) => {
                const isSelected = formData.category_ar.includes(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleCategoryChange("ar", option)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition border ${
                      isSelected
                        ? "bg-[#009952] text-white border-[#009952] font-medium"
                        : "bg-black/20 text-gray-400 border-white/10 hover:border-white/20"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Project Settings & Cover Image */}
      <div className="bg-[#112935] p-6 rounded-2xl border border-white/10 space-y-6">
        <h2 className="text-lg font-bold text-white">
          Project Settings & Cover Image
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Project Link (optional)
            </label>
            <input
              type="url"
              name="link"
              value={formData.link}
              onChange={handleChange}
              placeholder="https://yourproject.com"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Skills / Tech Stack
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="React, Next.js, Tailwind, Supabase..."
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Display Order (Higher shows first)
            </label>
            <input
              type="number"
              name="display_order"
              value={formData.display_order}
              onChange={handleChange}
              placeholder="0"
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#CBACF9]"
            />
          </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Icon List
              </label>
              
              {/* Icon Visual List */}
              <div className="flex flex-wrap gap-4 mb-4">
                {formData.icon_lists
                  .split(",")
                  .map((s: string) => s.trim())
                  .filter(Boolean)
                  .map((iconUrl: string, index: number) => (
                    <div
                      key={index}
                      className="relative w-16 h-16 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center group"
                    >
                      <Image
                        src={iconUrl}
                        alt={`Icon ${index + 1}`}
                        width={40}
                        height={40}
                        className="w-10 h-10 object-contain"
                        unoptimized
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const currentIcons = formData.icon_lists
                            .split(",")
                            .map((s: string) => s.trim())
                            .filter(Boolean);
                          const newIcons = currentIcons.filter((_: string, i: number) => i !== index);
                          setFormData((prev) => ({
                            ...prev,
                            icon_lists: newIcons.join(", "),
                          }));
                        }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}

                {/* Upload Button */}
                <label className="w-16 h-16 border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#CBACF9] hover:bg-white/5 transition-colors">
                  <Upload size={20} className="text-gray-400" />
                  <span className="text-[10px] text-gray-500 mt-1">Add</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      try {
                        setUploading(true);
                        const url = await uploadImage(file);
                        const currentIcons = formData.icon_lists
                          .split(",")
                          .map((s: string) => s.trim())
                          .filter(Boolean);
                        
                        setFormData((prev) => ({
                          ...prev,
                          icon_lists: [...currentIcons, url].join(", "),
                        }));
                      } catch (error) {
                        console.error("Error uploading icon:", error);
                        alert("Error uploading icon");
                      } finally {
                        setUploading(false);
                      }
                    }}
                  />
                </label>
              </div>

              {/* Manual Input Fallback */}
              <input
                type="text"
                name="icon_lists"
                value={formData.icon_lists}
                onChange={handleChange}
                placeholder="/next.svg, /tailwind.svg, https://... (comma separated)"
                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-sm text-gray-400 focus:outline-none focus:border-[#CBACF9]"
              />
              <p className="text-xs text-gray-500 mt-1">
                Upload icons directly or paste comma-separated URLs above.
              </p>
            </div>

          {/* Cover Image Upload */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Cover Image
            </label>

            {!imagePreview ? (
              <label
                htmlFor="image-upload"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer bg-black/20 hover:bg-black/30 transition"
                // onDragOver={handleDragOver}
                // onDrop={handleDrop}
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <Upload className="w-12 h-12 mb-4 text-gray-400" />
                  <p className="mb-2 text-sm text-gray-400">
                    <span className="font-semibold">Click to upload</span> or
                    drag and drop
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
                <div className="relative h-80 rounded-xl overflow-hidden border border-white/10">
                  <Image
                    src={imagePreview}
                    alt="Cover preview"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-4 right-4 p-2 bg-red-600 hover:bg-red-700 rounded-lg transition shadow-lg"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>
            )}

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Or paste direct image URL"
              className="mt-4 w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#CBACF9]"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
