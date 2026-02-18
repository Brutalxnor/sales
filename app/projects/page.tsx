"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowLeft, ExternalLink } from "lucide-react";
import { useSpace } from "@/contexts/SpaceContext";
import { useProjects } from "@/data";

const Z_SPACING = 1700;
const PROJECTS_PER_PAGE = 6;

export default function ProjectsPage() {
  const { scrollRef, setTargetScroll, sectionCount: globalSectionCount } = useSpace();
  const { projects, loading: hookLoading } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");
  const [displayCount, setDisplayCount] = useState(PROJECTS_PER_PAGE);

  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollThumbRef = useRef<HTMLDivElement>(null);
  const scrollIconRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);

  // Reset scroll + register section count when entering this page
  useEffect(() => {
    setTargetScroll(0);
  }, [setTargetScroll]);

  const categories = ["All", "Web", "Mobile", "AI/ML", "Game"];

  const getProjectCategories = (project: any): string[] => {
    if (Array.isArray(project.category) && project.category.length > 0) return project.category;
    if (typeof project.category === "string" && project.category) return [project.category];
    const cats: string[] = [];
    const sk = (project.skills || "").toLowerCase();
    if (sk.includes("unity") || sk.includes("vr")) cats.push("Game");
    if (sk.includes("react native") || sk.includes("flutter")) cats.push("Mobile");
    if (sk.includes("python") || sk.includes("ai") || sk.includes("machine learning")) cats.push("AI/ML");
    if (cats.length === 0 || sk.includes("react") || sk.includes("next")) {
      if (!cats.includes("Web")) cats.push("Web");
    }
    return cats;
  };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => getProjectCategories(p).includes(activeCategory));
  }, [projects, activeCategory]);

  const displayedProjects = filteredProjects.slice(0, displayCount);
  const hasMore = displayCount < filteredProjects.length;

  // Total sections = 1 (header) + displayed projects + 1 (footer / load more)
  const sectionCount = 1 + displayedProjects.length + 1;

  const handleLoadMore = () => {
    // Calculate new total count first
    const currentCount = displayedProjects.length;
    const nextCount = Math.min(currentCount + PROJECTS_PER_PAGE, filteredProjects.length);
    
    // Nothing to load?
    if (nextCount === currentCount) return;

    // Current geometric state
    const oldN = sectionCount;     // currently rendered section count
    const newN = 1 + nextCount + 1; // new section count after update

    // We want to keep the user at the roughly same *absolute* Z position.
    // Current (relative) scroll is 0..1, mapping to (oldN - 1) spacing units.
    // New (relative) scroll should map to the same absolute distance in the new (newN - 1) space.
    // newScroll * (newN - 1) = oldScroll * (oldN - 1)
    const currentScroll = scrollRef.current;
    const newScroll = currentScroll * (oldN - 1) / (newN - 1);

    setDisplayCount(nextCount);
    // Instant jump to the new relative position, keeping the user physically in the same place
    setTargetScroll(newScroll);
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setDisplayCount(PROJECTS_PER_PAGE);
    setTargetScroll(0);
  };

  // Register section count with SpaceContext for snap-to-section
  useEffect(() => {
    globalSectionCount.current = sectionCount;
  }, [sectionCount, globalSectionCount]);

  // Z-depth animation loop for this page's sections
  useEffect(() => {
    const N = sectionCount;
    // Calculate total travel based on number of sections * spacing per section
    // We want the last section to be at 0 when scroll is 100%
    const totalTravel = Z_SPACING * (N - 1);

    const animate = () => {
      const scroll = scrollRef.current;

      // Scroll indicator
      const pct = `${scroll * 100}%`;
      if (scrollThumbRef.current) scrollThumbRef.current.style.height = pct;
      if (scrollIconRef.current) scrollIconRef.current.style.top = pct;

      sectionsRef.current.forEach((el, i) => {
        if (!el) return;
        
        // Calculate normalized position (0 to 1) for this section
        const center = N > 1 ? i / (N - 1) : 0;
        
        // Calculate raw scroll delta
        const delta = scroll - center;
        
        // Convert to Z pixels
        const effectiveZ = delta * totalTravel;
        const absZ = Math.abs(effectiveZ);

        let opacity: number;
        if (i === 0 && delta <= 0) {
          // Header special case: fade out when scrolling past it
           opacity = 1;
        } else if (effectiveZ > 0) {
          // Passed section — fade out quickly as it goes behind camera
          opacity = Math.max(0, 1 - absZ / 800);
        } else {
          // Approaching section — visible from further away
          opacity = Math.max(0, 1 - absZ / 1200);
        }

        let extraScale = 1;
        if (effectiveZ > 0) extraScale = 1 + effectiveZ / 800;

        const clamped = Math.max(0, Math.min(1, opacity));
        el.style.transform = `translateZ(${effectiveZ}px) scale(${extraScale})`;
        el.style.opacity = String(clamped);
        el.style.visibility = clamped > 0.01 ? "visible" : "hidden";
        el.style.pointerEvents = clamped > 0.4 ? "auto" : "none";
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [scrollRef, sectionCount]);

  return (
    <>
      <div className="space-viewport">
        {/* SECTION 0: HEADER */}
        <div
          ref={(el) => { sectionsRef.current[0] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-8 px-4 max-w-4xl w-full">


            <div>
              <p className="section-subtitle mb-4">Our Portfolio</p>
              <h1 className="section-title text-[8vw] sm:text-[6vw] md:text-[5vw]">
                Choose your template
              </h1>
              <p className="text-white/40 text-sm sm:text-base max-w-md mx-auto mt-4">
                Scroll to explore our 100+ templates. We craft digital experiences that convert.
              </p>
            </div>

            <p className="text-white/20 text-xs font-mono">
              {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""} ·
              Showing {displayedProjects.length}
            </p>
          </div>
        </div>

        {/* PROJECT SECTIONS — one per displayed project */}
        {displayedProjects.map((project, i) => {
          const techStack = project.skills
            ?.split(",")
            .map((s: string) => s.trim())
            .slice(0, 4);
          const cats = getProjectCategories(project);

          return (
            <div
              key={project.id}
              ref={(el) => { sectionsRef.current[i + 1] = el; }}
              className="space-section"
            >
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 px-4 max-w-5xl w-full">
                {/* Project image */}
                <div className="relative w-full md:w-1/2 aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
                  {project.img ? (
                    <Image
                      src={project.img}
                      alt={project.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center">
                      <span className="text-white/20 text-xs font-mono">No preview</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {cats.map((c, ci) => (
                      <span
                        key={ci}
                        className="px-2 py-0.5 text-[10px] font-mono uppercase bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-full"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <span className="text-white/30 text-xs font-mono">
                      {String(i + 1).padStart(2, "0")} / {String(displayedProjects.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>

                {/* Project info */}
                <div className="w-full md:w-1/2 text-left space-y-4">
                  <h2 className="section-title text-3xl sm:text-4xl md:text-5xl">
                    {project.title}
                  </h2>

                  {project.description && (
                    <p className="text-white/40 text-sm sm:text-base leading-relaxed line-clamp-4">
                      {project.description}
                    </p>
                  )}

                  {techStack && techStack.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {techStack.map((tech: string, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs font-mono uppercase tracking-wider text-white/50 border border-white/10 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      className="fantik-btn interactive inline-flex"
                    >
                      <span>View Project</span>
                      <ExternalLink className="arrow w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* LAST SECTION: Load More / End */}
        <div
          ref={(el) => { sectionsRef.current[displayedProjects.length + 1] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-8 px-4">
            {hasMore ? (
              <>
                <p className="section-subtitle mb-2">More to explore</p>
                <h2 className="section-title text-[5vw] sm:text-[4vw] md:text-[3vw]">
                  Keep Going
                </h2>
                <p className="text-white/40 text-sm max-w-md">
                  {filteredProjects.length - displayCount} more project{filteredProjects.length - displayCount !== 1 ? "s" : ""} waiting
                </p>
                <button
                  onClick={handleLoadMore}
                  className="fantik-btn interactive"
                >
                  <span>Load More Projects</span>
                  <ArrowRight className="arrow w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <p className="section-subtitle mb-2">End of Portfolio</p>
                <h2 className="section-title text-[5vw] sm:text-[4vw] md:text-[3vw]">
                  That&apos;s All
                </h2>
                <p className="text-white/40 text-sm max-w-md">
                  You&apos;ve seen all {filteredProjects.length} projects.
                  Ready to start yours?
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/201044148241"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fantik-btn interactive"
                  >
                    <span>Start a Project</span>
                    <ArrowRight className="arrow w-4 h-4" />
                  </a>

                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-track hidden lg:block">
        <div ref={scrollThumbRef} className="scroll-thumb" style={{ height: "0%" }} />
        <div
          ref={scrollIconRef}
          className="scroll-indicator-icon text-white"
          style={{ top: "0%" }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="-translate-x-[7px]"
          >
            <path d="M12 2L12 22M12 22L5 15M12 22L19 15" />
          </svg>
        </div>
      </div>
    </>
  );
}
