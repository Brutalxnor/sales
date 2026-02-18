// components/toolsuite/ComparisonSection.tsx
"use client";

import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  FaCheckCircle,
  FaTimesCircle,
  FaRocket,
  FaUsersCog,
  FaInfinity,
  FaCalendarPlus,
  FaTools,
} from "react-icons/fa";
import Image from "next/image";

export default function ComparisonSection() {
  const { language } = useLanguage();

  // Comparison features
  const features = [
    {
      id: 1,
      name: language === "en" ? "Reliable Performance" : "أداء موثوق",
      icon: <FaRocket className="text-blue-600" />,
      toolSuite: true,
      others: false,
      description:
        language === "en"
          ? "Smooth experience without lag"
          : "تجربة سلسة بدون تأخير",
    },
    {
      id: 2,
      name: language === "en" ? "No Downtime" : "بدون توقف",
      icon: <FaUsersCog className="text-blue-600" />,
      toolSuite: true,
      others: false,
      description:
        language === "en"
          ? "24/7 access to all tools"
          : "وصول إلى جميع الأدوات على مدار الساعة",
    },
    {
      id: 3,
      name: language === "en" ? "Multiple Accounts" : "حسابات متعددة",
      icon: <FaTools className="text-blue-600" />,
      toolSuite: true,
      others: false,
      description:
        language === "en"
          ? "New accounts when needed"
          : "حسابات جديدة عند الحاجة",
    },
    {
      id: 4,
      name: language === "en" ? "Unlimited Credits" : "رصيد غير محدود",
      icon: <FaInfinity className="text-blue-600" />,
      toolSuite: true,
      others: false,
      description:
        language === "en" ? "Never run out of credits" : "لن تنفد الأرصدة أبدا",
    },
    {
      id: 5,
      name: language === "en" ? "New Tools Monthly" : "أدوات جديدة شهريًا",
      icon: <FaCalendarPlus className="text-blue-600" />,
      toolSuite: true,
      others: false,
      description:
        language === "en"
          ? "Constantly expanding collection"
          : "مجموعة متنامية باستمرار",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-300">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "COMPARISON" : "مقارنة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en" ? (
                <>
                  ToolSuite vs <span className="text-red-500">Others</span>
                </>
              ) : (
                <>
                  ToolSuite مقابل <span className="text-red-500">الآخرين</span>
                </>
              )}
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              {language === "en"
                ? "See why thousands of users choose ToolSuite over other service providers"
                : "تعرف على سبب اختيار آلاف المستخدمين لـ ToolSuite بدلاً من مقدمي الخدمات الآخرين"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* ToolSuite Card */}
            <div className="bg-white rounded-xl shadow-lg border-2 border-blue-100 overflow-hidden transform hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 py-6 px-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">ToolSuite</h3>
                    <p className="text-blue-100">
                      {language === "en" ? "Premium Solution" : "الحل المتميز"}
                    </p>
                  </div>
                  <div className="h-12 w-12 bg-white/20 rounded-full p-2">
                    <Image
                      src="/icons/ToolsLogo.png"
                      alt="ToolSuite"
                      width={32}
                      height={32}
                    />
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature.id} className="flex items-start">
                      <div className="bg-green-100 p-2 rounded-full text-green-600 mt-0.5 mr-4 flex-shrink-0">
                        <FaCheckCircle />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 flex items-center">
                          {feature.icon}
                          <span className="ml-2">{feature.name}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {feature.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 bg-blue-50 rounded-lg p-3 text-center font-medium text-blue-700">
                  {language === "en"
                    ? "All for just $29.95/month"
                    : "كل ذلك مقابل 29.95 دولار/شهريًا فقط"}
                </div>
              </div>
            </div>

            {/* Competitors Card */}
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden opacity-90">
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-700 to-gray-600 py-6 px-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">
                      {language === "en" ? "Others" : "الآخرون"}
                    </h3>
                    <p className="text-gray-300">
                      {language === "en"
                        ? "Typical Providers"
                        : "مقدمو الخدمة النموذجيون"}
                    </p>
                  </div>
                  <div className="h-12 w-12 bg-white/20 rounded-full p-2 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature.id} className="flex items-start">
                      <div className="bg-red-100 p-2 rounded-full text-red-600 mt-0.5 mr-4 flex-shrink-0">
                        <FaTimesCircle />
                      </div>
                      <div>
                        <div className="font-medium text-gray-700 flex items-center">
                          {feature.icon}
                          <span className="ml-2">{feature.name}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {language === "en" ? "Not available" : "غير متوفر"}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 bg-gray-100 rounded-lg p-3 text-center font-medium text-gray-700">
                  {language === "en"
                    ? "Typically $100+ per tool monthly"
                    : "عادة 100+ دولار لكل أداة شهريًا"}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom callout */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white text-center shadow-lg">
            <h3 className="text-xl font-bold mb-3">
              {language === "en" ? "The Choice is Clear" : "الخيار واضح"}
            </h3>
            <p className="text-lg mb-0">
              {language === "en"
                ? "Join 450+ users who are already saving time and money with ToolSuite"
                : "انضم إلى أكثر من +450 مستخدم يوفرون الوقت والمال بالفعل مع ToolSuite"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
