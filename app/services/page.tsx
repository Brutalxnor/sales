"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useSpace } from "@/contexts/SpaceContext";
import { ArrowLeft } from "lucide-react";

export default function ServicesPage() {
  const { setTargetScroll } = useSpace();

  useEffect(() => {
    // Reset scroll when entering the page
    setTargetScroll(0);
  }, [setTargetScroll]);

  return (
    <div className="min-h-screen pt-32 pb-10 px-4 flex flex-col items-center relative z-10 w-full max-w-7xl mx-auto">
      
      {/* Header Text */}
      <div className="max-w-4xl text-center mb-16 animate-fade-in-up">
        <h1 className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl font-light leading-relaxed tracking-wide text-white/80">
          Branding, Web & Motion studio, that performs <br className="hidden md:block"/>
          <span className="text-white font-normal">unseen visuals</span> and <span className="text-white font-normal">breaks the routine</span> <br className="hidden md:block"/>
          to make <span className="text-white font-normal">unheard brands finally heard</span>
        </h1>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl mb-auto animate-fade-in-up delay-[100ms]">
        {/* Design */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-normal text-white border-b border-white/10 pb-2">Design</h3>
          <ul className="space-y-2 text-white/50 font-light text-sm md:text-base">
            <li className="hover:text-white transition-colors cursor-default">UI/UX Design</li>
            <li className="hover:text-white transition-colors cursor-default">Web Design</li>
            <li className="hover:text-white transition-colors cursor-default">3D Design</li>
            <li className="hover:text-white transition-colors cursor-default">Branding</li>
            <li className="hover:text-white transition-colors cursor-default">Motion</li>
          </ul>
        </div>

        {/* Coding */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-normal text-white border-b border-white/10 pb-2">Coding</h3>
          <ul className="space-y-2 text-white/50 font-light text-sm md:text-base">
            <li className="hover:text-white transition-colors cursor-default">Creative Coding</li>
            <li className="hover:text-white transition-colors cursor-default">GLSL Shaders</li>
            <li className="hover:text-white transition-colors cursor-default">Front-end</li>
            <li className="hover:text-white transition-colors cursor-default">Back-end</li>
            <li className="hover:text-white transition-colors cursor-default">WebGL</li>
          </ul>
        </div>

        {/* Strategy */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-normal text-white border-b border-white/10 pb-2">Strategy</h3>
          <ul className="space-y-2 text-white/50 font-light text-sm md:text-base">
            <li className="hover:text-white transition-colors cursor-default">Content Strategy</li>
            <li className="hover:text-white transition-colors cursor-default">Brand Strategy</li>
            <li className="hover:text-white transition-colors cursor-default">Tone of Voice</li>
            <li className="hover:text-white transition-colors cursor-default">Positioning</li>
          </ul>
        </div>

        {/* Social */}
        <div className="space-y-4">
          <h3 className="text-xl md:text-2xl font-normal text-white border-b border-white/10 pb-2">Social</h3>
          <ul className="space-y-2 text-white/50 font-light text-sm md:text-base">
            <li className="hover:text-white transition-colors cursor-default">Social Media</li>
            <li className="hover:text-white transition-colors cursor-default">Campaigns</li>
            <li className="hover:text-white transition-colors cursor-default">Copywriting</li>
          </ul>
        </div>
      </div>

      {/* Map Graphic */}
      <div className="relative w-full max-w-[200px] h-[100px] mt-8 mb-8 opacity-50 mix-blend-screen">
         <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-full h-full relative">
                 {/* Using Vector1.png as likely geometric shape/map, or just a placeholder */}
                 
             </div>
         </div>
      </div>

      {/* Back Button */}
      <Link href="/" className="group flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors pb-8">
        <span className="text-base font-light tracking-widest uppercase">Back</span>
      </Link>
    </div>
  );
}
