// components/toolsuite/FinalCta.tsx
"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";

export default function FinalCta() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  const handleClick = () => {
    window.open(
      "https://sublaunch.com/toolsuite/checkout?ref=712104",
      "_blank"
    );
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {data.finalCta.title}
          </h2>
          <p className="text-xl text-gray-700 mb-8">{data.finalCta.subtitle}</p>

          <button
            onClick={handleClick}
            className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white text-xl font-bold py-4 px-10 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 mb-4"
          >
            {data.finalCta.buttonText}
          </button>

          <div className="inline-block bg-green-100 text-green-800 px-6 py-2 rounded-full text-sm font-medium mt-4">
            {data.finalCta.guarantee}
          </div>
        </div>
      </div>
    </section>
  );
}
