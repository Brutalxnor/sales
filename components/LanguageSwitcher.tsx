"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();
  const pathname = usePathname();

  const hiddenPaths = ["/playbook", "/ai-course-creator"];
  if (hiddenPaths.includes(pathname)) return null;

  return (
    <button
      onClick={toggleLanguage}
      className={`
        fixed bottom-5 right-5 z-50
        group
        w-14 h-14 flex items-center justify-center
        bg-gradient-to-br from-[#04e77a] to-[#009952]
        text-white text-lg font-black
        shadow-2xl hover:scale-105 hover:shadow-green-400/30
        ring-2 ring-[#05fa88]/40 hover:ring-[#00b35e] transition-all duration-200
        rounded-full
      `}
      aria-label="Switch Language"
    >
      <span className="flex items-center gap-1">
        <Globe className="w-6 h-6 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,.12)] transition-transform group-hover:rotate-12" />
        <span className="font-bold tracking-wider drop-shadow-sm">
          {language === "en" ? "ع" : "EN"}
        </span>
      </span>
      {/* Decorative highlight */}
      <span className="absolute top-3 left-3 w-2 h-2 bg-white/40 blur-md rounded-full animate-pulse pointer-events-none" />
    </button>
  );
};

export default LanguageSwitcher;
