"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const { language } = useLanguage();

  const handleCTAClick = (type: string) => {
    if (type === "Yearly") {
      window.open(
        "https://sublaunch.com/toolsuite/checkout?ref=712104&price=2",
        "_blank"
      );
    } else if (type === "Montly") {
      window.open(
        "https://sublaunch.com/toolsuite/checkout?ref=712104",
        "_blank"
      );
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden shadow-lg bg-gradient-to-tr from-blue-600 to-blue-400">
            <Image
              src="/icons/ToolsLogo.png" // Make sure to add this image to your public folder
              alt="ToolSuite Logo"
              width={56}
              height={56}
              className="object-cover rounded-xl"
              priority
            />
          </div>
          <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-blue-800 via-blue-600 to-blue-500 bg-clip-text text-transparent tracking-tight drop-shadow-lg select-none">
            TOOL<span className="text-orange-400">SUITE</span>
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-6 flex-1 justify-center">
          <a
            href="#problem"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
          >
            {language === "en" ? "Problem" : "المشكلة"}
          </a>
          <a
            href="#benefits"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
          >
            {language === "en" ? "Benefits" : "الفوائد"}
          </a>
          <a
            href="#tools"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
          >
            {language === "en" ? "Tools" : "الأدوات"}
          </a>
          <a
            href="#faq"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50"
          >
            {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
          </a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex gap-3 w-full md:w-auto justify-center">
          <button
            onClick={() => handleCTAClick("Yearly")}
            className="bg-white border border-blue-200 text-blue-700 font-semibold py-2 px-5 rounded-md shadow hover:bg-blue-50 transition-all duration-200"
          >
            {language === "en" ? "Yearly Subscription" : "اشتراك سنوي"}
          </button>
          <button
            onClick={() => handleCTAClick("Montly")}
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-2 px-6 rounded-md shadow-lg transition-all duration-200 border-b-4 border-blue-800"
          >
            {language === "en" ? "Monthly Subscription" : "اشتراك شهري"}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="flex md:hidden justify-center gap-4 mt-2 pb-1 overflow-x-auto px-4">
        <a
          href="#problem"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50 whitespace-nowrap"
        >
          {language === "en" ? "Problem" : "المشكلة"}
        </a>
        <a
          href="#benefits"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50 whitespace-nowrap"
        >
          {language === "en" ? "Benefits" : "الفوائد"}
        </a>
        <a
          href="#tools"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50 whitespace-nowrap"
        >
          {language === "en" ? "Tools" : "الأدوات"}
        </a>
        <a
          href="#faq"
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 px-2 py-1 rounded-md hover:bg-blue-50 whitespace-nowrap"
        >
          {language === "en" ? "FAQ" : "الأسئلة الشائعة"}
        </a>
      </nav>
    </header>
  );
}
