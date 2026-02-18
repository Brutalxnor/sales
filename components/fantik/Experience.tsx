"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, Send, ExternalLink } from "lucide-react";
import { useSpace } from "@/contexts/SpaceContext";
import { useProjects } from "@/data";

const SECTION_COUNT = 5;
const TRAVEL_PER_SECTION = 3500;

export default function Experience() {
  const { scrollRef, sectionCount, setTargetScroll } = useSpace();
  const { projects } = useProjects();
  const featuredProjects = projects.slice(0, 4);

  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const scrollThumbRef = useRef<HTMLDivElement>(null);
  const scrollIconRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number>(0);

  // Register section count + reset scroll on mount
  useEffect(() => {
    sectionCount.current = SECTION_COUNT;
    setTargetScroll(0);
  }, [sectionCount, setTargetScroll]);

  // Section z-depth animation loop
  useEffect(() => {
    const N = SECTION_COUNT;

    const animate = () => {
      const scroll = scrollRef.current;

      // Update scroll indicator
      const pct = `${scroll * 100}%`;
      if (scrollThumbRef.current) scrollThumbRef.current.style.height = pct;
      if (scrollIconRef.current) scrollIconRef.current.style.top = pct;

      // Update each section's z-depth transform
      sectionsRef.current.forEach((el, i) => {
        if (!el) return;

        const center = N > 1 ? i / (N - 1) : 0;
        const delta = scroll - center;
        const effectiveZ = delta * TRAVEL_PER_SECTION;
        const absZ = Math.abs(effectiveZ);

        let opacity: number;
        if (i === 0 && delta <= 0) {
          opacity = 1;
        } else if (effectiveZ > 0) {
          // Passed section — fade out
          opacity = Math.max(0, 1 - absZ / 600);
        } else {
          // Approaching section — visible earlier
          opacity = Math.max(0, 1 - absZ / 800);
        }

        let extraScale = 1;
        if (effectiveZ > 0) {
          extraScale = 1 + effectiveZ / 800;
        }

        const clampedOpacity = Math.max(0, Math.min(1, opacity));
        el.style.transform = `translateZ(${effectiveZ}px) scale(${extraScale})`;
        el.style.opacity = String(clampedOpacity);
        el.style.visibility = clampedOpacity > 0.01 ? "visible" : "hidden";
        el.style.pointerEvents = clampedOpacity > 0.4 ? "auto" : "none";
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [scrollRef]);

  return (
    <>
      {/* Perspective viewport for z-depth sections */}
      <div className="space-viewport">
        {/* SECTION 0: HERO */}
        <div
          ref={(el) => { sectionsRef.current[0] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center justify-center text-center gap-5 px-4">
            <p className="section-subtitle">
              {"{ Digital Reality Engineers ® }"}
            </p>

            <h1 className="section-title text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[7vw]">
              PRIME
              <br />
              SOFTWORKS
            </h1>

            <Link href="/projects" className="fantik-btn mt-6 interactive">
              <span>View Our Work</span>
              <ArrowRight className="arrow w-4 h-4" />
            </Link>

            <div className="flex gap-3 mt-4">
              <a
                href="mailto:hello@primesoftworks.com"
                className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-white/60 transition-colors interactive"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center hover:border-white/60 transition-colors interactive"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* SECTION 1: SERVICES */}
        <div
          ref={(el) => { sectionsRef.current[1] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-10 px-4 max-w-5xl w-full">
            <div>
              <p className="section-subtitle mb-4">Core Systems</p>
              <h2 className="section-title text-[6vw] sm:text-[5vw] md:text-[4vw]">
                Services
              </h2>
            </div>

            <div className="w-full max-w-3xl text-center flex flex-col items-center gap-8">
               <p className="text-white/50 text-base sm:text-lg md:text-xl leading-relaxed font-light">
                 From concept to code, we provide end-to-end solutions. 
                 Explore our capabilities in design, development, strategy, and more.
               </p>
               
               <Link href="/services" className="fantik-btn interactive">
                  <span>View Services</span>
                  <ArrowRight className="arrow w-4 h-4" />
               </Link>
            </div>
          </div>
        </div>

        {/* SECTION 2: WORK — real projects from Supabase */}
        <div
          ref={(el) => { sectionsRef.current[2] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-4 px-4 max-w-3xl w-full">
            <div>
              <p className="section-subtitle mb-2">Selected Operations</p>
              <h2 className="section-title text-[4vw] sm:text-[3vw] md:text-[2.5vw]">
                Work
              </h2>
            </div>

            <div className="w-full max-w-4xl text-center flex flex-col items-center gap-8 py-8">
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/30 to-transparent" />
              
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-white leading-tight tracking-wide">
                We don&apos;t just build websites. <br />
                <span className="text-white/40 italic">We engineer digital gravity.</span>
              </h3>

              <p className="text-white/50 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed font-light">
                Every project is a fusion of technical precision and visual emotion. 
                We strip away the noise to reveal the essential, crafting experiences 
                that capture attention and drive results.
              </p>
            </div>

            <Link href="/projects" className="fantik-btn mt-2 interactive">
              <span>View All Projects</span>
              <ArrowRight className="arrow w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* SECTION 3: ABOUT */}
        <div
          ref={(el) => { sectionsRef.current[3] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-8 px-4 max-w-3xl">
            <p className="section-subtitle mb-2">Who We Are</p>
            <h2 className="section-title text-[5vw] sm:text-[4vw] md:text-[3vw]">
              We are a full-cycle studio
            </h2>
            <p className="text-white/40 text-base sm:text-lg leading-relaxed max-w-2xl">
              Crafting brands, immersive web experiences & motion that help
              businesses grow and stand out. We design & build for startups,
              SaaS, B2B, AI/ML & Web3 — turning bold ideas into digital reality.
            </p>
            <Link href="/about" className="fantik-btn mt-4 interactive">
              <span>Learn More</span>
              <ArrowRight className="arrow w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* SECTION 4: CONTACT */}
        <div
          ref={(el) => { sectionsRef.current[4] = el; }}
          className="space-section"
        >
          <div className="flex flex-col items-center text-center gap-8 px-4">
            <p className="section-subtitle mb-2">Get In Touch</p>
            <h2 className="section-title text-[8vw] sm:text-[6vw] md:text-[5vw]">
              Let&apos;s Talk
            </h2>
            <p className="text-white/40 text-sm sm:text-base max-w-md">
              Ready to start your next project? We&apos;d love to hear from you.
            </p>
            <Link
              href="/contact"
              className="fantik-btn mt-4 px-10 py-5 text-base interactive"
            >
              <span>Contact Us</span>
              <ArrowRight className="arrow w-5 h-5" />
            </Link>

            <div className="flex gap-4 mt-6 text-white/30 text-sm font-mono">
              <a
                href="mailto:hello@primesoftworks.com"
                className="hover:text-white transition-colors interactive"
              >
                hello@primesoftworks.com
              </a>
            </div>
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
