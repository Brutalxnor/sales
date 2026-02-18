import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import DeleteProjectButton from "@/components/elbashhaa/DeleteProjectButton";
import DraggableProjectList from "@/components/elbashhaa/DraggableProjectList";

export const dynamic = "force-dynamic";

export default async function ProjectsAdminPage() {
  const supabase = createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("display_order", { ascending: false })
    .order("created_at", { ascending: false });
  console.log(projects, "aslkdhkjasd");

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Projects Management
          </h1>
          <p className="text-gray-400">Showcase your work and case studies</p>
        </div>
        <Link
          href="/elbashhaa/projects/new"
          className="bg-gradient-to-r from-purple-500 to-[#CBACF9] text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <Plus size={20} />
          <span>New Project</span>
        </Link>
      </div>

      <DraggableProjectList initialProjects={projects || []} />
    </div>
  );
}
