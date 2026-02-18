// components/toolsute/OfferSection.tsx
"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import CountdownTimer from "./CountdownTimer";

export default function OfferSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  const handleClick = () => {
    window.open(
      "https://sublaunch.com/toolsuite/checkout?ref=712104",
      "_blank"
    );
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {data.limitedOffer.title}
          </h2>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row justify-center items-center mb-6">
              <div className="mb-4 md:mb-0 md:mr-8">
                <div className="text-lg opacity-80">
                  {language === "en" ? "Regular Price" : "السعر العادي"}
                </div>
                <div className="text-2xl line-through opacity-70">
                  {data.limitedOffer.regularPrice}
                </div>
              </div>
              <div className="relative">
                <div className="absolute -top-7 -right-7 bg-yellow-400 text-yellow-800 rounded-full px-3 py-1 font-bold text-sm transform rotate-12">
                  -{data.limitedOffer.savingsPercent}
                </div>
                <div>
                  <div className="text-lg opacity-80">
                    {language === "en" ? "Current Price" : "السعر الحالي"}
                  </div>
                  <div className="text-5xl font-bold">
                    {data.limitedOffer.salePrice}
                  </div>
                  <div className="text-sm opacity-80">
                    {language === "en" ? "per month" : "شهريًا"}
                  </div>
                </div>
              </div>
            </div>
            <div className="text-xl mb-8">
              {data.limitedOffer.valueEquation}
            </div>
            <CountdownTimer />
            <button
              onClick={handleClick}
              className="bg-orange-500 hover:bg-orange-600 text-white text-xl font-bold py-4 px-10 rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 mt-6"
            >
              {data.hero.cta}
            </button>
            s{" "}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 px-4 py-2 rounded-lg flex items-center">
              <span className="mr-2">🔒</span>
              <span>{language === "en" ? "Secure Payment" : "دفع آمن"}</span>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-lg flex items-center">
              <span className="mr-2">⚡</span>
              <span>{language === "en" ? "Instant Access" : "وصول فوري"}</span>
            </div>
            <div className="bg-white/20 px-4 py-2 rounded-lg flex items-center">
              <span className="mr-2">🔄</span>
              <span>
                {language === "en" ? "Cancel Anytime" : "إلغاء في أي وقت"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
