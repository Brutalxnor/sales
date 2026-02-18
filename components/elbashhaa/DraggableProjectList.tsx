"use client";

import { useState, useEffect } from "react";
import { Reorder } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";
import Link from "next/link";
import { Pencil, GripVertical, Save, Loader2 } from "lucide-react";
import DeleteProjectButton from "./DeleteProjectButton";
import { useRouter } from "next/navigation";

interface Project {
  id: number;
  title_en: string;
  link: string;
  image: string;
  skills: string;
  category_en: string[];
  display_order: number;
}

interface DraggableProjectListProps {
  initialProjects: Project[];
}

export default function DraggableProjectList({
  initialProjects,
}: DraggableProjectListProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [loading, setLoading] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  // Update local state when initialProjects changes (e.g. after a refresh)
  useEffect(() => {
    setProjects(initialProjects);
  }, [initialProjects]);

  const handleReorder = (newOrder: Project[]) => {
    setProjects(newOrder);
    setHasChanged(true);
  };

  const saveOrder = async () => {
    setLoading(true);
    try {
      // Calculate new display_order values.
      // Top of the list = highest value.
      // We will assign values from (Total) down to 1.
      const total = projects.length;
      
      const updates = projects.map((project, index) => ({
        ...project,
        // If sorting DESC (highest first), index 0 should have the highest number.
        display_order: total - index, 
      }));

      // Perform upsert
      const { error } = await supabase.from("projects").upsert(updates, {
        onConflict: "id", // Assuming id is the PK
        ignoreDuplicates: false, 
      });

      if (error) throw error;

      setHasChanged(false);
      router.refresh();
      // Wait a bit for the refresh to hit
      setTimeout(() => alert("Order updated successfully!"), 100);

    } catch (error: any) {
      console.error("Error saving order:", error);
      alert("Error saving order: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {hasChanged && (
        <div className="sticky top-4 z-50 flex justify-end">
             <button
            onClick={saveOrder}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 bg-[#009952] text-white rounded-xl font-medium hover:opacity-90 disabled:opacity-50 transition shadow-lg animate-in fade-in slide-in-from-top-2"
          >
            {loading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <Save size={20} />
            )}
            Save New Order
          </button>
        </div>
      )}

      <div className="bg-[#112935] border border-white/10 rounded-2xl overflow-hidden">
        {/* Header Row (Fake Table Header for alignment) */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-white/5 border-b border-white/10 text-sm font-medium text-gray-400">
          <div className="col-span-1"></div> {/* Grip */}
          <div className="col-span-1">Order</div>
          <div className="col-span-4">Project Info</div>
          <div className="col-span-4">Skills</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        <Reorder.Group
          axis="y"
          values={projects}
          onReorder={handleReorder}
          className="divide-y divide-white/5"
        >
          {projects.map((project) => (
            <Reorder.Item
              key={project.id}
              value={project}
              className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/5 transition-colors bg-[#112935]"
              // Add a drag handle or make the whole row draggable
              // whileHover={{ scale: 1.01 }}
            >
              {/* Grip Handle */}
              <div className="col-span-1 cursor-grab active:cursor-grabbing text-gray-500 hover:text-white transition-colors">
                <GripVertical size={20} />
              </div>

              {/* Order Number (Optimistic) */}
              <div className="col-span-1 text-gray-300">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 text-sm font-mono">
                  {/* Visual placeholder: In 'edit' mode this might look static until saved, 
                      but let's just show the current valid one or the dragged position index? 
                      Actually, showing the *stored* display_order might be confusing if it hasn't simple changed.
                      Let's show the *rank* in the current list. */}
                   {projects.indexOf(project) + 1}
                </span>
              </div>

              {/* Project Info */}
              <div className="col-span-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-gray-800 flex-shrink-0">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title_en}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-700" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-white font-medium line-clamp-1">
                      {project.title_en}
                    </h3>
                    <a
                      href={project.link}
                      target="_blank"
                      className="text-blue-400 text-xs hover:underline mt-0.5 block truncate max-w-[200px]"
                    >
                      {project.link}
                    </a>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="col-span-4">
                <p className="text-gray-300 text-sm line-clamp-1">
                  {project.skills}
                </p>
                {/* Categories badges could go here too */}
                 {project.category_en && project.category_en.length > 0 && (
                   <div className="flex gap-1 mt-1 flex-wrap">
                      {project.category_en.map((cat: string) => (
                        <span key={cat} className="text-[10px] px-1.5 py-0.5 bg-white/10 rounded text-gray-400">
                          {cat}
                        </span>
                      ))}
                   </div>
                 )}
              </div>

              {/* Actions */}
              <div className="col-span-2 flex items-center justify-end gap-2">
                <Link
                  href={`/elbashhaa/projects/${project.id}`}
                  className="p-2 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded-lg transition-colors"
                >
                  <Pencil size={18} />
                </Link>
                <DeleteProjectButton id={project.id} />
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
        
        {projects.length === 0 && (
           <div className="px-6 py-12 text-center text-gray-500">
               No projects found.
           </div>
        )}
      </div>
    </div>
  );
}
