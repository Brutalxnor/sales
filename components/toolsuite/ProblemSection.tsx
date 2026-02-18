// // components/toolsuite/ProblemSection.tsx

"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaDollarSign,
  FaUsersCog,
  FaBan,
  FaCreditCard,
  FaExclamationTriangle,
} from "react-icons/fa";

export default function ProblemSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  // Icon mapping for problem points
  const iconMap = {
    1: <FaDollarSign className="text-3xl text-red-500" />,
    2: <FaUsersCog className="text-3xl text-red-500" />,
    3: <FaBan className="text-3xl text-red-500" />,
    4: <FaCreditCard className="text-3xl text-red-500" />,
  };

  return (
    <section id="problem" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-red-50 px-6 py-2 rounded-full mb-6 border-b-4 border-red-200">
              <span className="text-red-800 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "The Problem" : "المشكلة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              <span className="text-red-600">{data.problem.title}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {language === "en"
                ? "See how much you're losing every month by paying for individual subscriptions"
                : "تعرف على مقدار ما تخسره كل شهر من خلال دفع اشتراكات فردية"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.problem.painPoints.map((point) => (
              <div
                key={point.id}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
                  {iconMap[point.id as keyof typeof iconMap]}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {point.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-gradient-to-r from-red-50 to-red-100 rounded-xl border-l-4 border-red-500 shadow-md">
            <div className="flex items-start">
              <div className="text-red-500 text-3xl mr-4 flex-shrink-0">
                <FaExclamationTriangle />
              </div>
              <div>
                <h3 className="text-xl font-bold text-red-800 mb-2">
                  {language === "en"
                    ? "The Cost of Inaction"
                    : "تكلفة عدم التصرف"}
                </h3>
                <p className="text-lg text-gray-800 leading-relaxed">
                  {language === "en"
                    ? "Continuing to overpay for software subscriptions will keep draining your profits and slowing your business growth. The longer you wait, the more money you're losing every single month."
                    : "استمرار الدفع الزائد مقابل اشتراكات البرامج سيستمر في استنزاف أرباحك وإبطاء نمو عملك. كلما انتظرت أكثر، كلما خسرت المزيد من المال كل شهر."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
