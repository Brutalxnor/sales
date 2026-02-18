// Final piece: add a mobile navigation for smaller screens
// components/toolsuite/MobileNav.tsx
"use client";

import React, { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="md:hidden">
      <button
        onClick={toggleMenu}
        className="p-2 text-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {isMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white shadow-md py-4 z-50">
          <nav className="flex flex-col space-y-3 px-4">
            <a
              href="#problem"
              className="text-gray-700 hover:text-blue-500 py-2 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {language === "en" ? "Problem" : "المشكلة"}
            </a>
            <a
              href="#benefits"
              className="text-gray-700 hover:text-blue-500 py-2 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {language === "en" ? "Benefits" : "الفوائد"}
            </a>
            <a
              href="#how-it-works"
              className="text-gray-700 hover:text-blue-500 py-2 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {language === "en" ? "How It Works" : "كيف يعمل"}
            </a>
            <a
              href="#tools"
              className="text-gray-700 hover:text-blue-500 py-2 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {language === "en" ? "Tools" : "الأدوات"}
            </a>
            <a
              href="#faq"
              className="text-gray-700 hover:text-blue-500 py-2 transition-colors duration-200"
              onClick={toggleMenu}
            >
              {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
