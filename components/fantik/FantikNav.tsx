"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Sparkles } from "lucide-react";
import Image from "next/image";

export default function FantikNav() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <nav className="fixed top-0 left-0 w-full z-[9000] px-6 py-5 flex items-center justify-between pointer-events-none" style={{ marginBottom: "500px" }}>
        {/* Logo */}
        <Link
          href="/"
          className="relative z-50 pointer-events-auto interactive"
        >
          <div className="flex items-center gap-4">
            <Image
              src="/icons/psw logo-11.png"
              alt="PS"
              width={70}
              height={64}
              className="object-cover opacity-90"
            />
            <span className="hidden sm:block text-white/90 font-medium tracking-[0.15em] text-[15px] uppercase" style={{ marginRight: "10px" }}>
              Prime Softworks®
            </span>
          </div>
        </Link>

        {/* Right Controls */}
        <div className="flex items-center gap-5 z-50 pointer-events-auto">
          {/* Music Visualizer */}
          <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full border border-white/15 hover:border-white/40 transition-colors interactive">
            <div className="flex items-end gap-[2px] h-3.5">
              <span className="w-[1.5px] bg-white/70 h-full animate-[bounce_1s_infinite]" />
              <span className="w-[1.5px] bg-white/70 h-2/3 animate-[bounce_1.2s_infinite]" />
              <span className="w-[1.5px] bg-white/70 h-full animate-[bounce_0.8s_infinite]" />
              <span className="w-[1.5px] bg-white/70 h-1/2 animate-[bounce_1.1s_infinite]" />
            </div>
          </button>
        </div>
      </nav>
    </>
  );
}
