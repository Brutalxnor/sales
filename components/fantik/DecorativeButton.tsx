"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface DecorativeButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
  icon?: boolean;
}

export default function DecorativeButton({ href, children, className = "", icon = false }: DecorativeButtonProps) {
  return (
    <Link href={href} className={`relative group inline-flex items-center justify-center px-6 py-3 text-white border border-white/30 rounded-[23px] overflow-hidden transition-all duration-300 hover:border-white hover:bg-white/5 ${className}`}>
        
        {/* Corner Squares */}
        <span className="absolute top-0 left-0 w-1 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:rotate-45 transform origin-top-left" />
        <span className="absolute top-0 right-0 w-1 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:-rotate-45 transform origin-top-right" />
        <span className="absolute bottom-0 left-0 w-1 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:-rotate-45 transform origin-bottom-left" />
        <span className="absolute bottom-0 right-0 w-1 h-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 group-hover:rotate-45 transform origin-bottom-right" />

        <span className="relative z-10 font-[Inter] text-sm tracking-wide uppercase flex items-center gap-2">
            {children}
            {icon && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
        </span>
    </Link>
  );
}
