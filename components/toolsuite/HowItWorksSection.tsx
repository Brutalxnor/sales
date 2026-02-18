// // components/toolsuite/HowItWorksSection.tsx

"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToolSuiteData } from "@/data/toolSuiteData";
import {
  FaUserPlus,
  FaPuzzlePiece,
  FaBolt,
  FaLock,
  FaClock,
  FaStar,
  FaChevronRight,
} from "react-icons/fa";

export default function HowItWorksSection() {
  const { language } = useLanguage();
  const data = useToolSuiteData();

  // Define enhanced step icons
  const stepIcons = [
    <FaUserPlus key="signup" className="text-white text-4xl" />,
    <FaPuzzlePiece key="extension" className="text-white text-4xl" />,
    <FaBolt key="access" className="text-white text-4xl" />,
  ];

  return (
    <section
      id="how-it-works"
      className="py-24 bg-gradient-to-b from-blue-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-r from-blue-50 to-blue-100 opacity-50"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-100 rounded-full opacity-30 -mb-20 -mr-20"></div>
      <div className="absolute top-40 left-10 w-16 h-16 bg-blue-200 rounded-full opacity-20"></div>
      <div className="absolute right-1/4 bottom-1/3 w-24 h-24 bg-blue-50 rounded-full opacity-60"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced section header */}
          <div className="text-center mb-16">
            <div className="inline-block bg-blue-50 px-6 py-2 rounded-full mb-6 border-b-4 border-blue-200">
              <span className="text-blue-100 font-bold uppercase tracking-wider text-sm">
                {language === "en" ? "Simple Process" : "عملية بسيطة"}
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {language === "en" ? (
                <>
                  <span className="text-blue-600">How</span> ToolSuite Works
                </>
              ) : (
                <>
                  كيف <span className="text-blue-600">تعمل</span> ToolSuite
                </>
              )}
            </h2>
            <p className="text-lg text-gray-700 flex items-center justify-center">
              <FaClock className="text-blue-500 mr-2" />
              {language === "en"
                ? "Setup in just 2 minutes"
                : "إعداد في دقيقتين فقط"}
            </p>
          </div>

          {/* Enhanced step cards with connection elements */}
          <div className="relative">
            {/* Connection lines (visible on desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-300 via-blue-400 to-blue-500 transform -translate-y-1/2 rounded-full z-0"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 relative z-10">
              {data.howItWorks.steps.map((step, index) => (
                <div
                  key={step.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-blue-100 transform hover:-translate-y-2"
                >
                  {/* Step number badge and gradient header */}
                  <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 relative">
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold">
                      {step.id}
                    </div>
                    <div className="flex justify-center">
                      <div className="h-24 w-24 bg-blue-500 rounded-full flex items-center justify-center shadow-lg border-4 border-blue-400/30 group-hover:scale-110 transition-transform duration-300">
                        {stepIcons[index]}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                      {step.title}
                    </h3>
                    <p className="text-gray-700 text-center">
                      {step.description}
                    </p>

                    {/* Step-specific features */}
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      {step.id === 1 && (
                        <div className="flex items-center justify-center text-blue-600 text-sm">
                          <FaClock className="mr-1" />
                          <span>
                            {language === "en"
                              ? "Takes only 60 seconds"
                              : "يستغرق 60 ثانية فقط"}
                          </span>
                        </div>
                      )}
                      {step.id === 2 && (
                        <div className="flex items-center justify-center text-blue-600 text-sm">
                          <FaLock className="mr-1" />
                          <span>
                            {language === "en"
                              ? "Secure installation"
                              : "تثبيت آمن"}
                          </span>
                        </div>
                      )}
                      {step.id === 3 && (
                        <div className="flex items-center justify-center text-blue-600 text-sm">
                          <FaStar className="mr-1" />
                          <span>
                            {language === "en"
                              ? "Premium tools unlocked"
                              : "أدوات متميزة مفتوحة"}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Next step arrow (except for last step) */}
                  {index < data.howItWorks.steps.length - 1 && (
                    <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2 z-20">
                      <div className="bg-blue-500 rounded-full p-1 shadow-lg">
                        <FaChevronRight className="text-white" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced browser extension demo */}
          <div className="mt-20 bg-gradient-to-r from-blue-50 to-white rounded-2xl p-8 shadow-lg border border-blue-100 transform transition-all duration-500 hover:shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full opacity-20 -mt-20 -mr-20"></div>

            <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
              {/* Left side - Image with enhanced styling */}
              <div className="md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                  <Image
                    src="/AdsPower.png"
                    alt="Browser Extension Demo"
                    width={550}
                    height={330}
                    className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 bg-green-100 text-emerald-600 px-4 py-1 rounded-full text-sm font-medium">
                    {language === "en" ? "Browser Extension" : "إضافة المتصفح"}
                  </div>
                </div>
              </div>

              {/* Right side - Content with better styling */}
              <div className="md:w-1/2">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <div className="bg-green-100 p-2 rounded-full mr-3 text-emerald-600">
                      <FaBolt />
                    </div>
                    {language === "en"
                      ? "Seamless User Experience"
                      : "تجربة مستخدم سلسة"}
                  </h3>

                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {language === "en"
                      ? "Our extension gives you instant access to all premium tools with just one click. No more password management or multiple logins - everything is handled automatically."
                      : "تتيح لك الإضافة الخاصة بنا الوصول الفوري إلى جميع الأدوات المتميزة بنقرة واحدة فقط. لا مزيد من إدارة كلمات المرور أو تسجيلات الدخول المتعددة - يتم التعامل مع كل شيء تلقائيًا."}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="bg-blue-50 rounded-lg p-3 flex items-center">
                      <div className="bg-green-100 p-2 rounded-full mr-3 text-emerald-600">
                        <FaBolt className="text-sm" />
                      </div>
                      <span className="text-gray-800 text-sm">
                        {language === "en"
                          ? "One-click access"
                          : "وصول بنقرة واحدة"}
                      </span>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 flex items-center">
                      <div className="bg-green-100 p-2 rounded-full mr-3 text-emerald-600">
                        <FaLock className="text-sm" />
                      </div>
                      <span className="text-gray-800 text-sm">
                        {language === "en" ? "Secure login" : "تسجيل دخول آمن"}
                      </span>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 flex items-center">
                      <div className="bg-green-100 p-2 rounded-full mr-3 text-emerald-600">
                        <FaPuzzlePiece className="text-sm" />
                      </div>
                      <span className="text-gray-800 text-sm">
                        {language === "en"
                          ? "Works with Chrome/Edge"
                          : "يعمل مع Chrome/Edge"}
                      </span>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-3 flex items-center">
                      <div className="bg-green-100 p-2 rounded-full mr-3 text-emerald-600">
                        <FaStar className="text-sm" />
                      </div>
                      <span className="text-gray-800 text-sm">
                        {language === "en"
                          ? "Premium experience"
                          : "تجربة متميزة"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
